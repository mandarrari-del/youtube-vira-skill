// Regras do painel, sem tela: dá para testar com `node --test tests/extensao.test.mjs`.
const YVS = (() => {
  const VAZIO = () => ({ v: 1, modulos: [], notas: {}, dias: {}, ultimo: null, cfg: { meta: 30, inicio: true, painel: true, sozinho: true, tema: 'auto' } });
  const novoId = () => Math.random().toString(36).slice(2, 10);

  const idDoVideo = (txt) => {
    const m = String(txt).match(/(?:[?&]v=|youtu\.be\/|\/shorts\/|\/live\/|\/embed\/)([\w-]{11})(?![\w-])/);
    return m ? m[1] : null;
  };
  const idsDoTexto = (txt) => [...new Set(String(txt).split(/[\s,]+/).map(idDoVideo).filter(Boolean))];

  const minuto = (s) => {
    s = Math.max(0, Math.floor(s || 0));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = String(s % 60).padStart(2, '0');
    return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`;
  };
  const dia = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const menosDias = (n, base = new Date()) => new Date(base.getFullYear(), base.getMonth(), base.getDate() - n);

  // Dias seguidos com pelo menos 1 minuto. Hoje ainda sem estudo não quebra a sequência.
  const sequencia = (dias, hoje = new Date()) => {
    const ok = (n) => (dias[dia(menosDias(n, hoje))] || 0) >= 60;
    let n = ok(0) ? 0 : 1, total = 0;
    while (ok(n)) { total++; n++; }
    return total;
  };
  const ultimos7 = (dias, hoje = new Date()) =>
    [6, 5, 4, 3, 2, 1, 0].map((n) => { const d = menosDias(n, hoje); return { dia: dia(d), semana: d.getDay(), seg: dias[dia(d)] || 0 }; });

  const acha = (e, vid) => {
    const achados = e.modulos.filter((m) => m.aulas.some((a) => a.id === vid));
    const mod = achados.find((m) => e.ultimo && m.id === e.ultimo.mod) || achados[0];
    return mod ? { mod, i: mod.aulas.findIndex((a) => a.id === vid) } : null;
  };
  // Próxima aula: continua no módulo em que a pessoa parou; se acabou, vai para o primeiro com aula pendente.
  const proxima = (e) => {
    const lista = [...e.modulos].sort((a, b) => (e.ultimo && b.id === e.ultimo.mod) - (e.ultimo && a.id === e.ultimo.mod));
    for (const mod of lista) { const aula = mod.aulas.find((a) => !a.feita); if (aula) return { mod, aula }; }
    return null;
  };
  const poeAulas = (mod, aulas) => {
    const tem = new Set(mod.aulas.map((a) => a.id));
    const novas = aulas.filter((a) => !tem.has(a.id) && tem.add(a.id));
    mod.aulas.push(...novas.map((a) => ({ id: a.id, titulo: a.titulo || 'Vídeo ' + a.id, canal: a.canal || '', feita: false })));
    return novas.length;
  };

  const limpa = (t) => String(t).replace(/\s+/g, ' ').trim();
  const pedido = (e, mod) => {
    const l = [`Transforme estes vídeos em uma skill sobre "${limpa(mod.nome)}".`, '', 'Vídeos:'];
    mod.aulas.forEach((a, i) => l.push(`${i + 1}. ${limpa(a.titulo)}: https://www.youtube.com/watch?v=${a.id}`));
    const com = mod.aulas.filter((a) => (e.notas[a.id] || []).length);
    if (com.length) {
      l.push('', 'Minhas anotações (o que eu achei importante, com o minuto do vídeo):');
      com.forEach((a) => e.notas[a.id].forEach((n) => l.push(`- Vídeo ${mod.aulas.indexOf(a) + 1}, ${minuto(n.t)}: ${limpa(n.texto)}`)));
      l.push('', 'Use as anotações para saber onde prestar mais atenção. As regras da skill devem sair dos vídeos, não das anotações.');
    }
    l.push('', 'Leia todos por inteiro, guarde o que se repete entre eles, cite o vídeo e o minuto de cada regra e teste antes de instalar.');
    return l.join('\n');
  };

  // Cópia de segurança: só aceita o formato esperado e descarta o resto.
  const daCopia = (txt) => {
    const d = JSON.parse(txt), e = VAZIO(), T = (x, n = 300) => String(x ?? '').slice(0, n);
    if (!d || !Array.isArray(d.modulos)) throw new Error('Este arquivo não é uma cópia do painel.');
    const vid = (x) => /^[\w-]{11}$/.test(x);
    e.modulos = d.modulos.map((m) => ({ id: novoId(), nome: T(m.nome, 120) || 'Módulo', aulas: (m.aulas || []).filter((a) => a && vid(a.id)).map((a) => ({ id: a.id, titulo: T(a.titulo), canal: T(a.canal, 120), feita: !!a.feita })) }));
    for (const [k, v] of Object.entries(d.notas || {})) if (vid(k) && Array.isArray(v)) e.notas[k] = v.map((n) => ({ id: novoId(), t: +n.t || 0, texto: T(n.texto, 5000) }));
    for (const [k, v] of Object.entries(d.dias || {})) if (/^\d{4}-\d\d-\d\d$/.test(k) && +v > 0) e.dias[k] = +v;
    e.cfg.meta = Math.min(600, Math.max(5, +(d.cfg || {}).meta || 30));
    return e;
  };

  return { VAZIO, novoId, idDoVideo, idsDoTexto, minuto, dia, sequencia, ultimos7, acha, proxima, poeAulas, pedido, daCopia };
})();
if (typeof module !== 'undefined') module.exports = YVS;
