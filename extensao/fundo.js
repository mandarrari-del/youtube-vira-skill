// Ponte entre o painel e o leitor local. Só estas rotas, só este computador.
const ROTAS = ['entender', 'relatorio', 'aprofundar', 'ilustrar', 'perguntar', 'trabalho', 'criar-skill', 'instalar'];
chrome.runtime.onMessage.addListener((m, quem, responde) => {
  if (quem.id === chrome.runtime.id && m?.rota === 'recarregar') return void chrome.runtime.reload();
  if (quem.id !== chrome.runtime.id || !ROTAS.includes(m?.rota)) return;
  fetch('http://127.0.0.1:8871/' + m.rota, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(m.corpo) })
    .then((r) => r.json()).then(responde, () => responde({ desligado: true }));
  return true;
});
// Clique no ícone da extensão: mostra ou esconde o painel. Fora do YouTube, abre os estudos.
chrome.action.onClicked.addListener((aba) => {
  chrome.tabs.sendMessage(aba.id, { alterna: true }).catch(() => chrome.tabs.create({ url: 'https://www.youtube.com/#estudos' }));
});
