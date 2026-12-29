import http.client, json, sys, threading, time, unittest
from pathlib import Path
from unittest import mock
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "leitor"))
import leitor as L

class Leitor(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.s = L.ThreadingHTTPServer(("127.0.0.1", 0), L.Pedidos); cls.p = cls.s.server_address[1]
        threading.Thread(target=cls.s.serve_forever, daemon=True).start()
    @classmethod
    def tearDownClass(cls): cls.s.shutdown(); cls.s.server_close()
    def pede(self, rota, corpo, **cab):
        c = http.client.HTTPConnection("127.0.0.1", self.p); h = {"Origin": "chrome-extension://abc", **cab}
        c.request("POST", rota, json.dumps(corpo), {k: v for k, v in h.items() if v}); r = c.getresponse(); return r.status, json.loads(r.read())
    def test_prints_so_quando_a_tela_muda(self):
        a, b = bytes([20] * 576), bytes([20] * 540 + [200] * 36)
        self.assertEqual(L.diferentes(a, a), 0)
        self.assertGreaterEqual(L.diferentes(a, b), L.MUDOU)
        self.assertEqual(self.pede("/ilustrar", {"chave": "../x", "itens": []})[0], 400)

    def test_site_e_dominio_trocado_sao_recusados(self):
        v = {"id": "cfz-KhJjx9o"}
        with mock.patch.object(L, "entender") as e:
            for cab in ({"Origin": "https://www.youtube.com"}, {"Origin": None}, {"Host": "site.com:%d" % self.p}):
                self.assertEqual(self.pede("/entender", v, **cab)[0], 403)
            e.assert_not_called()
    def test_entrada_ruim(self):
        for v in ("../../etc/x", "--help     ", "", None): self.assertEqual(self.pede("/entender", {"id": v})[0], 400)
        self.assertEqual(self.pede("/perguntar", {"id": "cfz-KhJjx9o", "pergunta": " "})[0], 400)
        self.assertEqual(self.pede("/entender", [])[0], 400)
        self.assertEqual(self.pede("/entender", {"x": "a" * 300000})[0], 413)
    def test_minutos(self):
        m = [0, 335, 379]
        self.assertEqual(L.encaixa("5:50", m), 335); self.assertEqual(L.encaixa("[6:19]", m), 379)
        self.assertIsNone(L.encaixa("50:00", m)); self.assertIsNone(L.encaixa("logo", m)); self.assertEqual(L.segundos("1:02:05"), 3725)
    def test_skill_recusa_entrada_ruim(self):
        for v in ({"mod": "../x", "ids": ["cfz-KhJjx9o"]}, {"mod": "abcd1234", "ids": ["--out"]}, {"mod": "abcd1234", "ids": []}, {"mod": "abcd1234", "ids": ["%011d" % i for i in range(13)]}):
            self.assertEqual(self.pede("/criar-skill", v)[0], 400)
    def test_fonte_inventada_nao_passa(self):
        m = {"S1": [0, 335]}
        self.assertEqual(L.marcas_reais(["S1 5:40", "[S1 0:00]", "S9 0:00", "S1 90:00", "oi"], m), ["[S1 5:35]", "[S1 0:00]"])
        self.assertEqual(L.linha("a !`rm` {{x}}\n[S1 0:01]"), "a !'rm' {x} (S1 0:01)"); self.assertEqual(L.apelido("Página & Preço!"), "pagina-preco")
    def test_falha_chega_na_tela(self):
        with mock.patch.object(L, "legenda", side_effect=L.Falha("sem legenda")):
            j = self.pede("/perguntar", {"id": "AAAAAAAAAAA", "pergunta": "oi"})[1]["job"]
            for _ in range(50):
                t = self.pede("/trabalho", {"job": j})[1]
                if t["estado"] != "fazendo": break
                time.sleep(.05)
        self.assertEqual((t["estado"], t["erro"]), ("erro", "sem legenda"))
    def test_relatorio_encaixa_minutos_e_reaproveita(self):
        import tempfile
        i = [{"minuto": "5:50", "texto": "a"}, {"minuto": "99:00", "texto": "b"}]
        a = dict(idioma="inglês", titulo="T", resumo="R", para_quem="P", interesse="I", topicos=[{"titulo": "X", **i[0]}], numeros=i, citados=[], atencao=[], acoes=["faça"])
        with tempfile.TemporaryDirectory() as t, mock.patch.object(L, "GUARDA", Path(t)), mock.patch.object(L, "legenda", return_value=("oi", [0, 335])), mock.patch.object(L, "claude", return_value=a) as c:
            (Path(t) / "v").mkdir(); d = L.relatorio("v", False, print); L.relatorio("v", False, print)
        self.assertEqual(([x["t"] for x in d["numeros"]], d["topicos"][0], c.call_count), ([335, None], {"titulo": "X", "texto": "a", "t": 335}, 1))
    def test_aprofundar_so_pede_o_que_falta(self):
        import tempfile
        it = [{"id": "AAAAAAAAAAA", "t": 5, "texto": "ideia %d" % n} for n in range(14)]
        fala = lambda p, f: {"itens": [{"n": n, "explica": "e", "exemplo": "", "aplicar": ""} for n in range(1, 14)]}
        with tempfile.TemporaryDirectory() as t, mock.patch.object(L, "legenda", return_value=("oi", [0])), mock.patch.object(L, "claude", side_effect=fala) as c:
            a = L.aprofundar(Path(t), it, lambda p: None); b = L.aprofundar(Path(t), it, lambda p: None)
        self.assertEqual((len(a), a, c.call_count), (14, b, 2))
        for v in ({"chave": "../x", "itens": it}, {"chave": "AAAAAAAAAAA", "itens": []}, {"chave": "AAAAAAAAAAA", "itens": ["x"]}, {"chave": "AAAAAAAAAAA", "itens": [{"id": "--out", "texto": "a"}]}):
            self.assertEqual(self.pede("/aprofundar", v)[0], 400)
if __name__ == "__main__": unittest.main()
