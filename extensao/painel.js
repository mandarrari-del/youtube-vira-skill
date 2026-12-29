// Tela do painel dentro do YouTube. Tudo fica guardado neste navegador (chrome.storage.local).
(() => {
  if (window.top !== window) return;
  // Desenho: fundo cinza neutro ou preto, linhas finas e um degradê azul, violeta e framboesa só no que importa: ação principal, progresso, centro do mapa.
  // No mapa, cada assunto tem uma cor (--r1 a --r6), igual no ramo, na linha e nas ideias.
  const CSS = `
:host{all:initial}.raiz>*{pointer-events:auto}@media print{:host{position:static!important}}*{box-sizing:border-box}[hidden]{display:none!important}
.raiz{--f:#0f0f0f;--c:#1a1a1a;--c2:#272727;--l:#363636;--t:#f1f1f1;--s:#aaa;--m:#b9adff;--on:#a897ff;--off:#404040;--bc:#7a7a7a;--so:rgba(0,0,0,.6);--r1:#9aa8ff;--r2:#c9a6ff;--r3:#ff93bf;--r4:#ffb37d;--r5:#62d8cd;--r6:#80c6f7;--g:linear-gradient(100deg,#2f4bff,#7a35e8 55%,#d6246e);font:400 15px/1.55 "YVS Inter",Roboto,Arial,sans-serif;color:var(--t);-webkit-font-smoothing:antialiased}
.raiz.claro{--f:#f1f1f3;--c:#fff;--c2:#e8e8eb;--l:#d9d9de;--t:#18181b;--s:#5a5a63;--m:#5b35d9;--on:#6a3be4;--off:#cfcfd6;--bc:#85858f;--so:rgba(0,0,0,.18);--r1:#2f4bff;--r2:#7a35e8;--r3:#c2206a;--r4:#b4500a;--r5:#0b7a75;--r6:#1c6fb0}
h1,h2,h3,p,ol,ul{margin:0}h1{font-size:34px;font-weight:500;letter-spacing:-.025em;line-height:1.1}h2{font-size:25px;font-weight:500;letter-spacing:-.015em;line-height:1.25;text-wrap:balance}h3{font-size:16px;font-weight:600;line-height:1.4}
p,small{color:var(--s)}small{font-size:13px}button,input,textarea,select{font:inherit;color:inherit}svg{display:block;flex:none}
button{display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;border:1px solid var(--l);background:transparent;border-radius:10px;min-height:40px;padding:7px 16px;font-size:14px;font-weight:550;transition:background .15s,border-color .15s,color .15s}button:hover{background:var(--c2);border-color:var(--s)}button:active{background:var(--l)}
button.p,.pil{background:var(--g) border-box;color:#fff;border-color:transparent;font-weight:600}button.p:hover,.pil:hover{background:var(--g) border-box;border-color:transparent;filter:brightness(1.12)}button.p:disabled:hover{background:var(--g) border-box;filter:none}
button.x{border-color:transparent;padding:7px 10px;color:var(--s)}button.x:hover{color:var(--t);border-color:transparent}button.ic{padding:0;width:40px}button:disabled{opacity:.38;cursor:default}button:disabled:hover{background:transparent}
:focus-visible{outline:2px solid var(--on);outline-offset:2px}
input,textarea,select{width:100%;background:var(--c);border:1px solid var(--bc);border-radius:10px;min-height:44px;padding:10px 14px;transition:border-color .15s}input:hover,textarea:hover,select:hover{border-color:var(--s)}select option{background:var(--c)}textarea{resize:vertical;min-height:76px;display:block}::placeholder{color:var(--s);opacity:1}
.lin{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.entre{justify-content:space-between}.cx{display:grid;gap:14px}
.campo{display:grid;gap:6px;font-size:14px;font-weight:550}.campo>*{font-weight:400;font-size:15px}.av button{margin:-6px -8px -6px 14px;border-color:transparent;color:inherit;text-decoration:underline;text-underline-offset:3px;min-height:32px;padding:2px 10px}.av button:hover{background:none}
.trilho{display:flex;gap:4px;align-items:center}.trilho i,.trilho button{flex:1;min-width:0;height:4px;min-height:0;padding:0;border:0;border-radius:4px;background:var(--off)}.trilho .ok{background:var(--g)}.trilho button{position:relative;height:6px}.trilho button::after{content:"";position:absolute;inset:-9px 0}.trilho button:hover{background:var(--s)}.trilho .aqui{height:12px;background:var(--s)}.trilho .aqui.ok{background:var(--g)}
.home{position:fixed;inset:56px 0 0;z-index:2019;background:var(--f);overflow:auto;padding:44px 40px 96px}.home>div,.corpo,.mods,.lista,.lado,.ia,.fim{grid-template-columns:minmax(0,1fr)}.home>div{max-width:1080px;margin:auto;display:grid;gap:40px}
.topo{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:56px;align-items:center;padding-bottom:40px;border-bottom:1px solid var(--l)}.prox{display:flex;gap:32px;align-items:center}.prox img{width:340px;aspect-ratio:16/9;object-fit:cover;border-radius:14px;flex:none}.prox>div{min-width:0;display:grid;gap:10px;justify-items:start}.prox button{margin-top:10px;padding:9px 22px}
.meta{display:grid;gap:14px}.grande{font-size:15px;color:var(--s)}.grande b{font-size:44px;font-weight:400;letter-spacing:-.04em;line-height:1;color:var(--t);margin-right:8px;font-variant-numeric:tabular-nums}
.sem{display:grid;grid-template-columns:repeat(7,1fr);gap:10px;align-items:end;height:72px}.sem div{display:grid;gap:6px;justify-items:center;align-content:end;height:100%;font-size:12px;color:var(--s)}.sem i{width:100%;border-radius:3px;background:var(--off);min-height:3px}.sem i.on{background:linear-gradient(180deg,#d6246e,#7a35e8 55%,#2f4bff)}.sem .hoje{color:var(--t);font-weight:600}
.abas{display:flex;gap:26px;border-bottom:1px solid var(--l)}.abas button{border:0;border-radius:0;padding:0 0 12px;min-height:36px;color:var(--s);font-size:15px;position:relative}.abas button:hover{background:none;color:var(--t)}.abas button[aria-selected=true]{color:var(--t)}.abas button[aria-selected=true]::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:3px;border-radius:3px;background:var(--g)}
.corpo{display:grid;gap:26px}.cortes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:14px}.cortes:empty{display:none}.cortes .foto{margin:0;break-inside:avoid}.cortes .foto:only-child{grid-column:1/-1;max-width:460px}@media(max-width:560px){.cortes{grid-template-columns:minmax(0,1fr)}}.aj{display:grid;gap:32px;max-width:680px}.aj section{display:grid;gap:10px}.ops{background:var(--c);border:1px solid var(--l);border-radius:14px}.op{display:flex;align-items:center;justify-content:space-between;gap:16px 24px;padding:14px 18px;min-height:68px}.op+.op{border-top:1px solid var(--l)}.op>div:first-child{flex:1;min-width:0}.op b{display:block;font-weight:500}.op small{display:block;margin-top:2px}.op>.lin{flex:none;flex-wrap:nowrap}.op select{width:190px}.op input[type=number]{width:84px;text-align:right}@media(max-width:760px){.op{flex-wrap:wrap}.op>div:first-child{flex-basis:200px}}.mods{display:grid;gap:14px}.lista{display:grid}.mod{border-top:1px solid var(--l);padding:22px 0}.mod:last-child{border-bottom:1px solid var(--l)}.mod summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px 24px;align-items:center;border-radius:8px}.mod summary::-webkit-details-marker{display:none}.mod summary h3{font-size:19px;font-weight:500;letter-spacing:-.01em}.mod .trilho{grid-column:1/-1}
.aulas{margin:18px 0 8px;padding:0;list-style:none}.aulas li{display:flex;gap:16px;align-items:center;padding:9px 0}.aulas img{width:88px;aspect-ratio:16/9;object-fit:cover;border-radius:6px}.aulas a{flex:1;min-width:0;color:inherit;text-decoration:none}.aulas a:hover{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}.aulas .ok a{color:var(--s)}.aulas .ok img{opacity:.55}
input[type=checkbox]{appearance:none;width:20px;height:20px;min-height:0;padding:0;border-radius:50%;border:1.5px solid var(--s);flex:none;cursor:pointer;display:grid;place-items:center;background:none}input[type=checkbox]:checked{background:var(--on);border-color:var(--on)}input[type=checkbox]:checked::after{content:"";width:9px;height:5px;border:solid var(--f);border-width:0 0 2px 2px;transform:translateY(-1px) rotate(-45deg)}input.liga[type=checkbox]{display:block;width:46px;height:28px;border:0;border-radius:28px;background:var(--bc);position:relative;transition:background .18s}input.liga[type=checkbox]::after,input.liga[type=checkbox]:checked::after{content:"";position:absolute;left:3px;top:3px;width:22px;height:22px;border:0;border-radius:50%;background:#fff;transform:none;transition:transform .18s}input.liga[type=checkbox]:checked{background:#6a3be4}input.liga[type=checkbox]:checked::after{transform:translateX(18px)}
.fio{position:relative}.fio::before{content:"";position:absolute;left:56px;top:14px;bottom:14px;width:1px;background:var(--l)}.nota{position:relative;display:grid;grid-template-columns:46px minmax(0,1fr) auto;gap:0 22px;align-items:start;padding:7px 0}.nota::before{content:"";position:absolute;left:53.5px;top:16px;width:6px;height:6px;border-radius:50%;background:var(--on);box-shadow:0 0 0 3px var(--c)}.nota p{color:var(--t);white-space:pre-wrap;overflow-wrap:anywhere}.nota button{position:relative;min-height:28px;padding:0 6px;font-size:13px}
.m{border-color:transparent!important;color:var(--m);font-variant-numeric:tabular-nums;font-weight:600;padding:0 6px!important;min-height:26px;font-size:13px;border-radius:6px;justify-content:flex-end}.m:hover{background:var(--c2)}
.lado{position:fixed;right:20px;top:72px;z-index:2010;width:min(var(--larg,376px),calc(100vw - 56px));max-height:calc(100vh - 92px);overflow:auto;scrollbar-width:thin;scrollbar-color:var(--off) transparent;background:var(--c);border:1px solid var(--l);border-radius:16px;padding:0 20px 20px;display:grid;gap:18px;box-shadow:0 24px 60px -12px var(--so)}.puxa{position:fixed;z-index:2011;width:18px;cursor:ew-resize;touch-action:none;display:grid;place-items:center;border-radius:9px}.puxa::before{content:"";width:6px;height:56px;border-radius:6px;background:var(--bc);border:1px solid var(--c);transition:height .15s,background .15s}.puxa:hover::before,.puxa.on::before{height:84px;background:var(--on)}.lado .foto{max-width:560px}@media(max-width:700px){.puxa{display:none}}.lado .cab{position:sticky;top:0;z-index:3;background:var(--c);margin:0 -20px -10px;padding:10px 10px 8px;flex-wrap:nowrap}.lado .cab.corre{flex-wrap:wrap}.lado .cab .anda{flex-basis:100%;font-size:13px;padding:2px 10px 4px;color:var(--s)}.lado.mini{width:auto;max-width:min(376px,calc(100vw - 40px));padding:0 20px;overflow:hidden}.lado.mini .cab{margin:0 -20px;padding:6px 8px}.lado .cab button{font-size:13px;min-height:36px}.lado .cab .ic{width:36px}.lado .tres{display:grid;grid-template-columns:40px 1fr 40px;gap:8px}.lado h3.nome{font-size:19px;font-weight:500;letter-spacing:-.01em;line-height:1.3;margin-bottom:4px;overflow-wrap:anywhere;min-height:1.3em}button.mini{min-height:34px;padding:4px 12px 4px 9px;font-size:13px}
.ia{display:grid;gap:14px}.ia p{color:var(--t);overflow-wrap:anywhere}.ia h3{margin:8px 0 -6px}.ia .q{border-top:1px solid var(--l);padding-top:16px;display:grid;gap:8px}.ia .q h3{margin:0}.ia ol{padding-left:20px;display:grid;gap:4px}.ia li::marker{color:var(--s);font-size:13px}.ia summary{cursor:pointer;font-weight:550;font-size:14px}.ia pre{white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.6 inherit;font-family:inherit;color:var(--s);max-height:380px;overflow:auto;margin:12px 0 0}
.fim{display:grid;gap:14px}.fim small{display:block;margin-top:4px}.fim>h3{border-top:1px solid var(--l);padding-top:18px}.quadro{background:var(--c2);border-radius:12px;padding:16px}.quadro.ia h3:first-child{margin-top:0}
.anda{display:flex;gap:12px;align-items:center;color:var(--t)}.anda::before{content:"";width:14px;height:14px;flex:none;border-radius:50%;border:2px solid var(--off);border-top-color:var(--on);animation:gira 1s linear infinite}@keyframes gira{to{transform:rotate(1turn)}}
.mapa{position:fixed;inset:0;z-index:2030;background:var(--f);overflow:auto}.mapa .barra{position:sticky;top:0;left:0;z-index:2;background:var(--f);padding:16px 32px}.mapa .barra h2{font-size:17px}
.tela{position:relative;display:grid;grid-template-columns:minmax(300px,1fr) 230px minmax(300px,1fr);gap:84px;align-items:center;min-width:1100px;max-width:1440px;min-height:calc(100vh - 84px);margin:auto;padding:16px 40px 56px}.tela svg.fios{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.fios path{fill:none;stroke-width:2.5;stroke-linecap:round}
.centro{color:#fff;background:var(--g);border-radius:22px;padding:24px 20px;font-weight:600;font-size:21px;letter-spacing:-.015em;line-height:1.25;text-align:center;text-wrap:balance;box-shadow:0 18px 44px -14px var(--so)}.lados{display:grid;gap:14px}
.ramo{border:1.5px solid var(--l);border-radius:14px;background:var(--c);transition:border-color .15s}.ramo:hover,.ramo.on{border-color:var(--cor)}.ramo>button{width:100%;border:0;border-radius:13px;background:none;min-height:56px;padding:10px 16px;gap:14px;justify-content:flex-start;text-align:left}.ramo>button:hover{background:var(--c2)}.ramo>button b{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--cor);color:var(--c);font-size:13px;font-weight:650}.ramo>button span{flex:1;min-width:0;font-size:16px;font-weight:600;line-height:1.3}.ramo>button small{flex:none;font-weight:400}.ramo>button svg{color:var(--cor);transition:transform .15s}.ramo.on>button svg{transform:rotate(90deg)}
.ramo ul{margin:0;padding:2px 16px 14px 58px;list-style:none;display:grid;gap:12px}.ramo li{position:relative;font-size:14.5px;line-height:1.5;overflow-wrap:anywhere}.ramo li::before{content:"";position:absolute;left:-33px;top:7px;width:7px;height:7px;border-radius:50%;background:var(--cor)}.ver{min-height:26px;padding:1px 9px 1px 6px;gap:4px;font-size:12.5px;font-weight:600;border-radius:13px;color:var(--cor,var(--m));font-variant-numeric:tabular-nums;margin:3px 6px 0 0}.ver svg{width:12px;height:12px}
.rel{max-width:820px;margin:auto;padding:12px 32px 80px;display:grid;gap:40px}.rel header{background:var(--g);color:#fff;border-radius:20px;padding:34px 36px;display:grid;gap:12px}.rel header p{color:#fff}.rel header h1{font-size:30px;font-weight:600;text-wrap:balance}.rel section{display:grid;gap:14px}.rel h2{font-size:21px;font-weight:600}.rel p,.rel li{color:var(--t);font-size:16px;line-height:1.65;overflow-wrap:anywhere}.rel .top{display:grid;grid-template-columns:36px minmax(0,1fr);gap:4px 14px;padding-bottom:14px}.rel .top b{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;color:var(--c);background:var(--cor);font-size:14px}.rel .top h3{font-size:17.5px;align-self:center}.rel .top>div{grid-column:2}.rel ul,.rel ol{padding-left:20px;display:grid;gap:10px}.rel li::marker{color:var(--on);font-weight:600}.rel .ver{vertical-align:middle;margin:0 0 0 8px}
.tit{font-weight:600}.cheio{display:grid;gap:8px;margin-top:6px}.cheio p{font-size:14.5px;line-height:1.6;color:var(--t)}.cheio b{font-weight:600;color:var(--cor,var(--m))}.nota .cheio{padding-bottom:12px}.foto{display:block;width:100%;padding:0!important;margin-top:8px;border:1px solid var(--l);border-radius:10px;overflow:hidden;min-height:0;background:var(--l);aspect-ratio:16/9}.foto img{display:block;width:100%;height:100%;object-fit:contain}.foto:hover{border-color:var(--m)}.ramo details{margin-top:6px}.ramo summary{cursor:pointer;font-size:13px;font-weight:600;color:var(--cor);min-height:26px;display:inline-flex;align-items:center}.ramo summary::-webkit-details-marker{display:none}.ramo summary::before{content:"+";margin-right:6px}.ramo details[open] summary::before{content:"−"}.passos{padding-left:22px!important;gap:14px!important}
@media print{.raiz>:not(.mapa),.mapa .barra{display:none!important}.mapa{position:static;overflow:visible;background:#fff}.rel{max-width:none;padding:0;gap:26px}.rel header{border-radius:12px}.rel .top,.rel li{break-inside:avoid}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.pil{position:fixed;right:20px;bottom:24px;z-index:2010;box-shadow:0 14px 34px -8px var(--so);min-height:52px;padding:10px 24px;font-size:15px;border-radius:26px}
.av{position:fixed;left:50%;bottom:30px;transform:translateX(-50%);z-index:2040;background:var(--t);color:var(--f);border-radius:10px;padding:12px 20px;font-weight:550;font-size:14px;max-width:90vw}
@media(pointer:coarse){button{min-height:44px}.m::after{content:"";position:absolute;inset:-8px 0}}@media(max-width:1160px){.tela{grid-template-columns:minmax(0,1fr);gap:14px;min-width:0;min-height:0;padding:8px 20px 56px;align-items:start}.tela svg.fios{display:none}.centro{order:-1}.mapa .barra{padding:12px 20px}.rel{padding:8px 20px 56px}.rel header{padding:24px 22px}.rel header h1{font-size:24px}}
@media(max-width:1180px){.topo{gap:36px;grid-template-columns:minmax(0,1fr) 230px}.prox{flex-direction:column;align-items:stretch;gap:20px}.prox img{width:100%}}@media(max-width:860px){.home{padding:28px 20px 80px}.mod summary{grid-template-columns:minmax(0,1fr)}.mod summary button{justify-self:start}.abas{gap:20px}.topo{grid-template-columns:minmax(0,1fr)}.aulas li{flex-wrap:wrap;gap:8px 12px}.aulas a{flex-basis:120px}.aulas img{width:64px}}@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}.anda::before{animation-duration:4s}}`;
  const { VAZIO, novoId, idsDoTexto, minuto, dia, sequencia, ultimos7, acha, proxima, poeAulas, pedido, daCopia } = YVS;
  const h = (tag, at = {}, ...f) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(at)) {
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v);
    }
    e.append(...f.flat(Infinity).filter((x) => x !== null && x !== false && x !== undefined)); return e;
  };
  // A fonte entra pelo documento porque @font-face não vale dentro do shadow DOM.
  try { document.fonts.add(new FontFace('YVS Inter', Uint8Array.from(atob(YVS_FONTE), (c) => c.charCodeAt(0)), { weight: '100 900' })); } catch { /* fica com Roboto */ }
  const TRACO = { play: 'M7 5l12 7-12 7z', ant: 'M15 5l-7 7 7 7', prox: 'M9 5l7 7-7 7', fecha: 'M6 6l12 12M18 6L6 18', sol: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5', lua: 'M20 14.5A8.5 8.5 0 019.5 4 8.5 8.5 0 1020 14.5z', mais: 'M12 5v14M5 12h14', ok: 'M5 12.5l4.5 4.5L19 7.5', mapa: 'M10 12H6m4 0c4 0 2-6 6-6h2m-8 6c4 0 2 6 6 6h2M4 12h.01', skill: 'M12 4l1.8 6.2L20 12l-6.2 1.8L12 20l-1.8-6.2L4 12l6.2-1.8z', menos: 'M6 12h12', abre: 'M7 10l5 5 5-5', refaz: 'M19 12a7 7 0 11-2.1-5M19 4v4h-4', volta: 'M10 6l-6 6 6 6M4 12h16', folha: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6' };
  const ic = (n) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', width: 17, height: 17, fill: n === 'play' ? 'currentColor' : 'none', stroke: 'currentColor', 'stroke-width': 1.75, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' })) s.setAttribute(k, v); p.setAttribute('d', TRACO[n]); s.append(p); return s; };
  const casa = h('div', { id: 'yvs-painel' }), sombra = casa.attachShadow({ mode: 'open' }), raiz = h('div', { className: 'raiz' });
  sombra.append(h('style', {}, CSS), raiz);
  // O YouTube troca de vídeo com uma transição que desenha a coluna de sugeridos por cima de tudo. Com nome próprio e do tamanho da tela, o painel entra nela no lugar certo: na frente. Os cliques fora dele passam direto.
  casa.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2019;view-transition-name:yvs-painel';
  // O que a pessoa digita aqui não pode virar atalho do YouTube (k pausa, m tira o som...).
  for (const ev of ['keydown', 'keyup', 'keypress']) sombra.addEventListener(ev, (e) => { if (!e.altKey) e.stopPropagation(); });

  let E = VAZIO(), aba = 'mod', novo = false, vista = '', abertos = new Set(), busca = '', abaLado = 'entender', folha = null;
  const IA = {}; // por vídeo: { analise, conversa, passo, erro, tentar }
  const rasc = h('textarea', { placeholder: 'Escreva uma anotação. Enter salva, Shift+Enter pula linha.', ariaLabel: 'Anotação' });
  const perg = h('textarea', { placeholder: 'Pergunte algo sobre este vídeo. Enter envia.', ariaLabel: 'Pergunta sobre o vídeo', maxLength: 1000 });
  const video = () => document.querySelector('video.html5-main-video, #movie_player video');
  const atual = () => (location.pathname === '/watch' ? new URLSearchParams(location.search).get('v') : null);
  const anuncio = () => !!document.querySelector('#movie_player.ad-showing');
  const pega = async () => { const r = (await chrome.storage.local.get('estudos')).estudos; return r ? { ...VAZIO(), ...r, cfg: { ...VAZIO().cfg, ...r.cfg } } : VAZIO(); };
  let fila = Promise.resolve();
  const muda = (fn) => (fila = fila.then(async () => { const e = await pega(); fn(e); await chrome.storage.local.set({ estudos: e }); }).catch((x) => avisa('Não consegui salvar. Recarregue a página do YouTube.', x)));
  const avisa = (t, erro, desfaz) => { if (erro) console.warn('[Meus estudos]', erro); sombra.querySelector('.av')?.remove(); const a = h('div', { className: 'av', role: 'status' }, t, desfaz && h('button', { onclick: () => { a.remove(); desfaz(); } }, 'Desfazer')); raiz.append(a); setTimeout(() => a.remove(), desfaz ? 8000 : 4000); };
  const abre = (id, t) => { location.href = `https://www.youtube.com/watch?v=${id}${t ? `&t=${Math.floor(t)}s` : ''}`; };
  const dados = async (id) => { try { const r = await fetch(`/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}`); const j = await r.json(); return { id, titulo: j.title, canal: j.author_name }; } catch { return { id }; } };
  const img = (id) => h('img', { src: `https://i.ytimg.com/vi/${id}/mqdefault.jpg`, alt: '', loading: 'lazy' });
  // Um traço por aula. No vídeo, cada traço leva à aula dele. Módulo muito grande vira 40 traços proporcionais.
  const trilho = (m, vid, vai) => {
    const n = m.aulas.length; if (!n) return null;
    if (n > 40) { const ate = Math.round((feitas(m) / n) * 40); return h('div', { className: 'trilho' }, Array.from({ length: 40 }, (_, i) => h('i', { className: i < ate ? 'ok' : '' }))); }
    return h('div', { className: 'trilho' }, m.aulas.map((a, i) => { const c = [a.feita && 'ok', a.id === vid && 'aqui'].filter(Boolean).join(' '); return vai ? h('button', { className: c, title: a.titulo, ariaLabel: `Ir para a aula ${i + 1}: ${a.titulo}`, onclick: () => vai(i) }) : h('i', { className: c }); }));
  };
  // Apaga na hora e oferece desfazer: guarda só a parte mexida (módulos ou notas).
  const apaga = async (parte, texto, fn) => { let antes; await muda((e) => { antes = JSON.stringify(e[parte]); fn(e); }); avisa(texto, null, () => muda((e) => { e[parte] = JSON.parse(antes); })); };
  const campo = (rotulo, el) => h('label', { className: 'campo' }, rotulo, el);
  const feitas = (m) => m.aulas.filter((a) => a.feita).length;
  const conclui = (mod, vid, v) => muda((e) => { const a = e.modulos.find((m) => m.id === mod)?.aulas.find((x) => x.id === vid); if (a) a.feita = v; });
  const copia = async (m) => { try { await navigator.clipboard.writeText(pedido(E, m)); avisa('Pedido copiado. Agora cole no Claude Code.'); } catch (x) { avisa('O navegador não deixou copiar. Clique na página e tente de novo.', x); } };
  const nota = (vid, n) => h('div', { className: 'nota' },
    h('button', { className: 'm', title: 'Ir para este minuto', onclick: () => { const v = video(); if (atual() === vid && v) v.currentTime = n.t; else abre(vid, n.t); } }, minuto(n.t)),
    h('p', {}, n.texto),
    h('button', { className: 'x', ariaLabel: 'Apagar anotação', onclick: () => apaga('notas', 'Anotação apagada.', (e) => { e.notas[vid] = (e.notas[vid] || []).filter((x) => x.id !== n.id); }) }, 'Apagar'));

  function cartaoProxima() {
    const p = proxima(E);
    if (!p) return h('div', { className: 'prox' }, h('div', {}, h('h2', {}, E.modulos.length ? 'Você concluiu todas as aulas.' : 'Comece pelo primeiro módulo'), h('p', {}, E.modulos.length ? 'Crie um módulo novo ou transforme o que estudou em skill.' : 'Junte de três a quatro vídeos sobre o mesmo assunto. Cole os links ou abra uma playlist e importe.'), h('div', {}, h('button', { className: 'p', onclick: () => { novo = true; aba = 'mod'; pinta(); } }, 'Criar módulo'))));
    return h('div', { className: 'prox' }, img(p.aula.id), h('div', {}, h('p', {}, `Próxima aula de ${p.mod.nome}`), h('h2', {}, p.aula.titulo), h('div', {}, h('button', { className: 'p', onclick: () => muda((e) => { e.ultimo = { mod: p.mod.id }; }).then(() => abre(p.aula.id)) }, ic('play'), 'Assistir'))));
  }
  function cartaoMeta() {
    const m = Math.floor((E.dias[dia()] || 0) / 60), q = sequencia(E.dias), d = ultimos7(E.dias), max = Math.max(60, ...d.map((x) => x.seg)), tot = Math.floor(d.reduce((a, x) => a + x.seg, 0) / 60);
    return h('div', { className: 'meta' }, h('div', { className: 'grande' }, h('b', {}, String(m)), `de ${E.cfg.meta} min hoje`),
      h('div', { className: 'sem' }, d.map((x, i) => { const t = h('i', { className: x.seg ? 'on' : '' }); t.style.height = Math.round((x.seg / max) * 44) + 'px'; return h('div', { className: i === 6 ? 'hoje' : '', title: `${Math.round(x.seg / 60)} min` }, t, ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'][x.semana]); })),
      h('small', {}, q ? `${tot} min em 7 dias. ${q} ${q === 1 ? 'dia seguido' : 'dias seguidos'}.` : 'Estude 1 minuto para começar uma sequência.'));
  }
  // Campos que a pessoa está preenchendo não são refeitos quando o painel se atualiza no meio.
  const nm = h('input', { placeholder: 'Nome do módulo novo', ariaLabel: 'Nome do módulo novo', maxLength: 120 }); let escolha = null, formAberto = null, guardando = false;
  function formNovo() {
    const nome = h('input', { placeholder: 'Ex.: Low ticket do zero', maxLength: 120 }), links = h('textarea', { placeholder: 'Um por linha' });
    const criar = h('button', { className: 'p', onclick: async () => {
      const ids = idsDoTexto(links.value); if (!nome.value.trim()) { nome.focus(); return avisa('Dê um nome ao módulo.'); }
      if (links.value.trim() && !ids.length) return avisa('Não achei nenhum link de vídeo nesse texto.');
      criar.disabled = true; criar.textContent = 'Buscando os títulos...';
      const aulas = await Promise.all(ids.map(dados)), id = novoId(); novo = false; formAberto = null; abertos.add(id);
      await muda((e) => { const m = { id, nome: nome.value.trim(), aulas: [] }; poeAulas(m, aulas); e.modulos.push(m); }); avisa('Módulo criado.');
    } }, 'Criar módulo');
    setTimeout(() => nome.focus());
    return h('div', { className: 'cx mods' }, h('h2', {}, 'Novo módulo'), campo('Nome do módulo', nome), campo('Links dos vídeos', links), h('div', { className: 'lin' }, criar, h('button', { className: 'x', onclick: () => { novo = false; formAberto = null; pinta(); } }, 'Cancelar')));
  }
  function modulo(m) {
    const apagar = h('button', { className: 'x', onclick: () => apaga('modulos', 'Módulo apagado.', (e) => { e.modulos = e.modulos.filter((x) => x.id !== m.id); }) }, 'Apagar módulo');
    return h('details', { className: 'mod', open: abertos.has(m.id), ontoggle: (ev) => (ev.target.open ? abertos.add(m.id) : abertos.delete(m.id)) },
      h('summary', {}, h('div', {}, h('h3', {}, m.nome), h('small', {}, `${feitas(m)} de ${m.aulas.length} aulas concluídas`)), h('button', { disabled: !m.aulas.length, onclick: (ev) => { ev.preventDefault(); abreSkill(m); } }, 'Transformar em skill'), trilho(m)),
      fichaSkill(m) && h('div', { style: 'margin-top:16px' }, fichaSkill(m)),
      h('ul', { className: 'aulas' }, m.aulas.map((a) => h('li', { className: a.feita ? 'ok' : '' }, h('input', { type: 'checkbox', checked: a.feita, ariaLabel: `Concluir ${a.titulo}`, onchange: (ev) => conclui(m.id, a.id, ev.target.checked) }), img(a.id), h('a', { href: `https://www.youtube.com/watch?v=${a.id}`, onclick: (ev) => { if (ev.metaKey || ev.ctrlKey) return; ev.preventDefault(); muda((e) => { e.ultimo = { mod: m.id }; }).then(() => abre(a.id)); } }, a.titulo), h('small', {}, (E.notas[a.id] || []).length ? `${E.notas[a.id].length} notas` : ''), h('button', { className: 'x', ariaLabel: `Tirar ${a.titulo}`, onclick: () => apaga('modulos', 'Aula tirada do módulo.', (e) => { const x = e.modulos.find((y) => y.id === m.id); x.aulas = x.aulas.filter((y) => y.id !== a.id); }) }, 'Tirar')))),
      h('div', { className: 'lin', style: 'margin-left:-10px' }, apagar));
  }
  function listaMods() {
    const alvo = h('div', { className: 'lista' });
    const enche = () => { const q = busca.toLowerCase(), l = E.modulos.filter((m) => !q || m.nome.toLowerCase().includes(q) || m.aulas.some((a) => a.titulo.toLowerCase().includes(q))); alvo.replaceChildren(...(l.length ? l.map(modulo) : [h('p', {}, q ? 'Nada com esse nome.' : 'Seus módulos aparecem aqui.')])); };
    enche();
    return [novo ? (formAberto ||= formNovo()) : h('div', { className: 'lin entre' }, h('div', { style: 'flex:1;max-width:420px' }, h('input', { type: 'search', value: busca, placeholder: 'Buscar módulo ou aula', ariaLabel: 'Buscar módulo ou aula', oninput: (e) => { busca = e.target.value; enche(); } })), h('button', { onclick: () => { novo = true; pinta(); } }, ic('mais'), 'Novo módulo')), alvo];
  }
  function listaNotas() {
    const tit = {}; E.modulos.forEach((m) => m.aulas.forEach((a) => { tit[a.id] = a.titulo; }));
    const l = Object.entries(E.notas).filter(([, n]) => n.length);
    return l.length ? l.map(([id, n]) => h('div', { className: 'cx' }, h('h3', {}, tit[id] || n[0].titulo || 'Vídeo fora dos módulos'), h('div', { className: 'fio' }, n.map((x) => nota(id, x))))) : [h('p', {}, 'Abra uma aula e escreva a primeira anotação. O minuto do vídeo é salvo junto.')];
  }
  function ajustes() {
    const tema = h('select', { ariaLabel: 'Cor do painel', onchange: () => { const v = tema.value; muda((e) => { e.cfg.tema = v; }); } }, [['auto', 'Igual ao YouTube'], ['claro', 'Branca'], ['escuro', 'Preta']].map(([v, t]) => h('option', { value: v, selected: E.cfg.tema === v }, t)));
    const arq = h('input', { type: 'file', accept: '.json', ariaLabel: 'Arquivo da cópia', onchange: async () => { try { const n = daCopia(await arq.files[0].text()); await muda((e) => { e.modulos.push(...n.modulos); for (const k in n.notas) e.notas[k] = [...(e.notas[k] || []), ...n.notas[k]]; for (const k in n.dias) e.dias[k] = Math.max(e.dias[k] || 0, n.dias[k]); }); avisa('Cópia adicionada ao que você já tinha.'); } catch (x) { avisa('Não consegui ler esse arquivo.', x); } } });
    arq.hidden = true;
    const linha = (nome, conta, ...controle) => h('div', { className: 'op' }, h('div', {}, h('b', {}, nome), conta && h('small', {}, conta)), h('div', { className: 'lin' }, controle));
    const chave = (k, nome, conta) => { const c = h('input', { type: 'checkbox', className: 'liga', checked: E.cfg[k], ariaLabel: nome, onchange: () => { const v = c.checked; muda((e) => { e.cfg[k] = v; }); } }); c.setAttribute('role', 'switch'); const l = linha(nome, conta, c); l.onclick = (ev) => { if (ev.target !== c) c.click(); }; l.style.cursor = 'pointer'; return l; };
    const grupo = (nome, ...l) => h('section', {}, h('h3', {}, nome), h('div', { className: 'ops' }, l));
    return h('div', { className: 'aj' },
      grupo('Vídeos', chave('sozinho', 'Ler cada vídeo sozinho', 'Começa quando você abre o vídeo. Usa um pouco do seu plano do Claude.')),
      grupo('Painel', linha('Cor', '', tema), linha('Meta por dia', '', h('input', { type: 'number', min: 5, max: 600, value: E.cfg.meta, ariaLabel: 'Meta por dia, em minutos', onchange: (ev) => { const v = Math.min(600, Math.max(5, +ev.target.value || 30)); muda((e) => { e.cfg.meta = v; }); } }), 'min')),
      grupo('Seus dados', linha('Cópia de segurança', 'Baixe antes de remover a extensão, porque remover apaga tudo.', h('button', { onclick: () => { const u = URL.createObjectURL(new Blob([JSON.stringify(E, null, 1)], { type: 'application/json' })); h('a', { href: u, download: `meus-estudos-${dia()}.json` }).click(); setTimeout(() => URL.revokeObjectURL(u), 1000); } }, 'Baixar'), h('button', { onclick: () => arq.click() }, 'Trazer de volta'), arq),
        linha('Versão ' + chrome.runtime.getManifest().version, '', h('button', { onclick: () => { chrome.runtime.sendMessage({ rota: 'recarregar' }).catch(() => {}); setTimeout(() => location.reload(), 1200); } }, 'Atualizar extensão'))));
  }
  const botaoCor = (so) => { const t = claro() ? 'Versão preta' : 'Versão branca'; return h('button', { className: 'cor' + (so ? ' x ic' : ''), title: t, ariaLabel: t, onclick: () => { const v = claro() ? 'escuro' : 'claro'; muda((e) => { e.cfg.tema = v; }); } }, ic(claro() ? 'lua' : 'sol'), !so && t); };
  // Esconder nunca é sair: no vídeo fica o botão "Abrir Meus estudos" e, em qualquer página, o ícone da extensão reabre.
  const ajusta = (k, v) => { E.cfg[k] = v; pinta(); return muda((e) => { e.cfg[k] = v; }); };
  const mostra = () => { if (location.pathname === '/') { vista = 'aberto'; pinta(); } else { E.cfg.mini = false; ajusta('painel', true); } };
  const esconde = () => { const dica = () => avisa('Painel escondido. Para voltar, clique em Abrir Meus estudos, no canto de baixo.'); if (location.pathname === '/') { vista = ''; pinta(); avisa('Para voltar aos seus estudos, clique no ícone da extensão.'); } else { ajusta('painel', false); dica(); } };
  const pil = () => h('button', { className: 'pil', onclick: mostra }, ic('volta'), 'Abrir Meus estudos');
  chrome.runtime.onMessage.addListener((m) => {
    if (!m?.alterna) return; if (location.pathname !== '/' && !atual()) { location.href = 'https://www.youtube.com/#estudos'; return; }
    (sombra.querySelector('.home, .lado') ? esconde : mostra)();
  });
  function inicio() {
    const abas = [['mod', 'Módulos'], ['not', 'Anotações'], ['aj', 'Ajustes']];
    return h('div', { className: 'home' }, h('div', {},
      h('div', { className: 'lin entre' }, h('h1', {}, 'Meus estudos'), h('div', { className: 'lin' }, aba !== 'aj' && botaoCor(), h('button', { className: 'x', onclick: esconde }, 'Ver o YouTube normal'))),
      aba === 'mod' && h('div', { className: 'topo' }, cartaoProxima(), cartaoMeta()), h('div', { className: 'corpo' },
      h('div', { className: 'abas', role: 'tablist' }, abas.map(([k, t]) => h('button', { role: 'tab', ariaSelected: String(aba === k), onclick: () => { aba = k; pinta(); } }, t))),
      aba === 'mod' ? listaMods() : aba === 'not' ? listaNotas() : ajustes())));
  }
  // Ao trocar de vídeo, o título da página demora um instante: até lá, nada de mostrar o do vídeo anterior.
  let visto = '', velho = ['', 0];
  const tituloAgora = () => { const t = tituloPagina(); return t === 'YouTube' || (t === velho[0] && Date.now() - velho[1] < 3000) ? '' : t; };
  const tituloPagina = () => document.title.replace(/^\(\d+\)\s*/, '').replace(/ - YouTube$/, '');
  const salvaNota = () => { const v = video(), id = atual(), texto = rasc.value.trim(); if (!texto || !id) return; const t = anuncio() ? 0 : Math.floor(v?.currentTime || 0), titulo = tituloPagina(); rasc.value = ''; muda((e) => { (e.notas[id] ||= []).push({ id: novoId(), t, texto, titulo }); e.notas[id].sort((a, b) => a.t - b.t); }); };
  rasc.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && !ev.shiftKey && !ev.isComposing) { ev.preventDefault(); salvaNota(); } if (ev.key === 'Escape') rasc.blur(); });
  const pede = async (rota, corpo) => {
    let r; try { r = await chrome.runtime.sendMessage({ rota, corpo }); } catch { throw new Error('A extensão foi atualizada. Recarregue esta página.'); }
    if (!r || r.desligado) throw new Error('O leitor está desligado. Abra o arquivo iniciar.command, na pasta leitor do projeto, e tente de novo.');
    if (r.erro && !r.estado) throw new Error(r.erro); return r;
  };
  async function carregaIA(id) {
    if (IA[id]) return; IA[id] = { conversa: [], abrindo: true };
    const k = 'ia:' + id, g = (await chrome.storage.local.get(k))[k]; if (g) Object.assign(IA[id], g); IA[id].abrindo = false; pinta();
  }
  async function trabalha(id, rota, corpo, fim) {
    const x = IA[id]; if (!x || x.passo) return; x.erro = null; x.passo = 'Chamando o leitor...'; pinta();
    try {
      const { job } = await pede(rota, { id, ...corpo });
      for (;;) {
        const r = await pede('trabalho', { job });
        if (r.estado === 'erro') throw new Error(r.erro);
        if (r.estado === 'pronto') { fim(x, r.dados); break; }
        if (r.passo !== x.passo) { x.passo = r.passo; if (atual() === id) pinta(); }
        await new Promise((ok) => setTimeout(ok, 1500));
      }
      await chrome.storage.local.set({ ['ia:' + id]: { analise: x.analise, relatorio: x.relatorio, conversa: x.conversa } });
    } catch (e) { x.erro = e.message; x.tentar = () => trabalha(id, rota, corpo, fim); }
    x.passo = null; if (atual() === id) pinta();
  }
  const entende = (id, refaz) => trabalha(id, 'entender', { novo: !!refaz }, (x, d) => { x.analise = d; }).then(() => { const a = IA[id]?.analise; if (a && !IA[id].erro) { const l = itensDe(a, id); aprofunda(id, l.filter((i) => !FU[id]?.d[i.texto])); ilustra(id, l); } });
  const relata = (id, refaz) => trabalha(id, 'relatorio', { novo: !!refaz }, (x, d) => { x.relatorio = d; if (atual() === id) abreFolha(id); });
  const pergunta = () => { const id = atual(), p = perg.value.trim(); if (!p || !id || IA[id]?.passo) return; perg.value = ''; trabalha(id, 'perguntar', { pergunta: p }, (x, d) => { x.conversa = [...x.conversa, d].slice(-20); }); };
  perg.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && !ev.shiftKey && !ev.isComposing) { ev.preventDefault(); pergunta(); } if (ev.key === 'Escape') perg.blur(); });
  const pula = (t) => { const v = video(); if (v && !anuncio()) v.currentTime = t; };
  // Conteúdo completo de cada ideia, guardado pelo texto dela. Serve ao vídeo (chave = id) e ao módulo (chave = m-...).
  const FU = {};
  const itensDe = (a, id) => { const l = [...(a.pontos || []), ...(a.passos || [])].map((i) => ({ id, t: i.t || 0, texto: i.texto })).concat((a.mapa?.ramos || []).flatMap((x) => x.itens.filter((i) => i.links.length).map((i) => ({ ...i.links[0], texto: i.texto })))); return [...new Map(l.map((i) => [i.texto, i])).values()]; };
  async function carregaFu(chave) { if (FU[chave]) return; FU[chave] = { d: {} }; const k = 'fu:' + chave, g = (await chrome.storage.local.get(k))[k]; if (g) { FU[chave].d = { ...g, ...FU[chave].d }; pinta(); } }
  async function aprofunda(chave, itens) {
    const x = FU[chave] ||= { d: {} }; if (x.passo || !itens.length) return; x.erro = null; x.passo = 'Chamando o leitor...'; pinta();
    try {
      const { job } = await pede('aprofundar', { chave, itens });
      for (;;) {
        const r = await pede('trabalho', { job });
        if (r.estado === 'erro') throw new Error(r.erro);
        if (r.estado === 'pronto') { Object.assign(x.d, r.dados); break; }
        if (r.passo !== x.passo) { x.passo = r.passo; pinta(); }
        await new Promise((ok) => setTimeout(ok, 2000));
      }
      await chrome.storage.local.set({ ['fu:' + chave]: x.d });
    } catch (e) { x.erro = e.message; }
    x.passo = null; pinta();
  }
  // Prints do vídeo: ficam na pasta do leitor, e aqui só enquanto a aba está aberta.
  const FT = {}; let mapaChave = '';
  async function ilustra(chave, itens, prontas, corpo = { chave }) {
    const x = FT[chave] ||= { d: {} }; if (!itens.length) return; if (x.passo) { if (!prontas && x.quieto) x.depois = itens; return; } x.erro = null; x.passo = 'Abrindo o vídeo...'; x.quieto = prontas; if (!prontas) pinta();
    try {
      const { job } = await pede('ilustrar', { ...corpo, itens, prontas: !!prontas });
      for (;;) {
        const r = await pede('trabalho', { job });
        if (r.estado === 'erro') throw new Error(r.erro);
        if (r.estado === 'pronto') { Object.assign(x.d, r.dados); x.feito = !prontas || Object.keys(r.dados).length > 0; break; }
        if (r.passo !== x.passo) { x.passo = r.passo; if (!prontas) pinta(); }
        await new Promise((ok) => setTimeout(ok, prontas ? 500 : 1500));
      }
    } catch (e) { if (!prontas) x.erro = e.message; }
    x.passo = null; const l = x.depois; x.depois = null; if (l) return ilustra(chave, l, false, corpo); pinta();
  }
  const foto = (chave, i, vai, lugar = 'l') => { const x = FT[chave], src = x?.d[i.texto], t = i.t ?? i.links?.[0]?.t ?? 0, k = lugar + i.texto, nos = src && (x.nos ||= {}); return src && (nos[k]?.src === src ? nos[k] : nos[k] = { src, no: null }) && (nos[k].no ||= h('button', { className: 'foto', title: 'Ir para este minuto', ariaLabel: 'Imagem do vídeo em ' + minuto(t), onclick: () => vai(t) }, h('img', { src, alt: '' }))); };
  const cheio = (c) => c && h('div', { className: 'cheio' }, h('p', {}, c.explica), c.exemplo && h('p', {}, h('b', {}, 'Exemplo: '), c.exemplo), c.aplicar && h('p', {}, h('b', {}, 'Como aplicar: '), c.aplicar));
  const avisoFu = (chave, itens, rotulo) => {
    const x = FU[chave] || { d: {} }, faltam = itens.filter((i) => !x.d[i.texto]);
    const f = FT[chave] || (FT[chave] = { d: {} }, ilustra(chave, itens, true), FT[chave]);
    if (x.passo) return h('p', { role: 'status', className: 'anda' }, x.passo);
    return [f.passo && !f.quieto && h('p', { role: 'status', className: 'anda' }, f.passo), f.erro && h('p', { role: 'alert' }, 'Sem imagens: ' + f.erro), !faltam.length && !f.passo && !f.feito && h('div', {}, h('button', { onclick: () => ilustra(chave, itens) }, 'Colocar imagens do vídeo')), x.erro && h('p', { role: 'alert' }, x.erro), faltam.length > 0 && h('div', {}, h('button', { onclick: () => { aprofunda(chave, faltam); ilustra(chave, itens); } }, x.erro ? 'Tentar de novo' : rotulo))];
  };
  const itemIA = (i, F = {}, id) => h('div', { className: 'nota' }, i.t === null ? h('span') : h('button', { className: 'm', title: 'Ir para este minuto', onclick: () => pula(i.t) }, minuto(i.t)), h('div', {}, h('p', { className: 'tit' }, i.texto), foto(id, i, pula), cheio(F[i.texto])));
  // Mapa mental: tema no meio, assuntos dos dois lados, cada ideia com o minuto de onde saiu.
  let mapa = null;
  function telaMapa() {
    const vai = (l) => { fechaCheia(); if (l.id === atual()) pula(l.t); else abre(l.id, l.t); };
    const nomes = Object.fromEntries(E.modulos.flatMap((m) => m.aulas.map((a) => [a.id, a.titulo])));
    // skills antigas chamavam os vídeos de S1, S2: na tela, vira "vídeo 1"
    const limpo = (t) => t.trim().replace(/\bS(\d{1,2})\b/g, (_, n, i) => (i ? 'vídeo ' : 'Vídeo ') + n);
    const min = (l) => h('button', { className: 'ver', title: 'Assistir neste minuto' + (nomes[l.id] ? ': ' + nomes[l.id] : ''), ariaLabel: `Assistir em ${minuto(l.t)}`, onclick: () => vai(l) }, ic('play'), minuto(l.t));
    const n = mapa.ramos.length, on = (mapaAbertos ||= new Set());
    const ramo = (x, i) => {
      const lista = h('ul', { hidden: !on.has(i) }, x.links.length && x.links[0].t !== x.itens[0]?.links[0]?.t ? h('li', {}, 'Começa aqui ', x.links.map(min)) : null, x.itens.map((k) => h('li', {}, limpo(k.texto), h('div', {}, k.links.map(min)), mapaFu[k.texto] && h('details', {}, h('summary', {}, 'Conteúdo completo'), foto(mapaChave, k, () => k.links[0] && vai(k.links[0]), 'm'), cheio(mapaFu[k.texto])))));
      const bt = h('button', { ariaExpanded: String(on.has(i)), onclick: () => { poe(i, !on.has(i)); } }, h('b', {}, String(i + 1)), h('span', {}, limpo(x.texto)), h('small', {}, `${x.itens.length} ${x.itens.length === 1 ? 'ideia' : 'ideias'}`), ic('prox'));
      const e = h('div', { className: 'ramo' + (on.has(i) ? ' on' : '') }, bt, lista); e.style.setProperty('--cor', `var(--r${(i % 6) + 1})`); return e;
    };
    const ramos = mapa.ramos.map(ramo), meio = Math.ceil(n / 2);
    const tudo = h('button', { onclick: () => { const v = on.size < n; ramos.forEach((_, i) => poe(i, v)); } });
    const rotulo = () => { tudo.textContent = on.size < n ? 'Abrir tudo' : 'Fechar tudo'; };
    const poe = (i, v) => { v ? on.add(i) : on.delete(i); const e = ramos[i]; e.classList.toggle('on', v); e.lastChild.hidden = !v; e.firstChild.ariaExpanded = String(v); rotulo(); liga(); };
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), centro = h('div', { className: 'centro' }, limpo(mapa.centro)); svg.setAttribute('class', 'fios');
    // 1 em cima à esquerda, descendo; a segunda metade desce pela direita
    const tela = h('div', { className: 'tela' }, svg, h('div', { className: 'lados' }, ramos.slice(0, meio)), centro, h('div', { className: 'lados' }, ramos.slice(meio)));
    const liga = () => {
      const o = tela.getBoundingClientRect(), c = centro.getBoundingClientRect(), y0 = c.top + c.height / 2 - o.top; svg.replaceChildren();
      ramos.forEach((e, i) => { const d = i >= meio, q = e.firstChild.getBoundingClientRect(), x0 = (d ? c.right : c.left) - o.left, x1 = (d ? q.left : q.right) - o.left, y1 = q.top + q.height / 2 - o.top, mx = (x0 + x1) / 2, w = document.createElementNS('http://www.w3.org/2000/svg', 'path'); w.setAttribute('d', `M${x0} ${y0}C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`); w.style.stroke = `var(--r${(i % 6) + 1})`; svg.append(w); });
    };
    rotulo(); new ResizeObserver(liga).observe(tela);
    return h('div', { className: 'mapa', role: 'dialog', ariaModal: 'true', ariaLabel: 'Mapa mental' }, h('div', { className: 'barra lin entre' }, h('div', {}, h('h2', {}, 'Mapa mental'), h('small', {}, 'Clique em um assunto para abrir as ideias. O minuto leva ao trecho do vídeo.')), h('div', { className: 'lin' }, botaoCor(), tudo, h('button', { onclick: fechaCheia }, ic('fecha'), 'Fechar'))), tela);
  }
  let mapaAbertos = null, mapaFu = {};
  const fechaCheia = () => { mapa = folha = mapaAbertos = null; pinta(); };
  const estrangeiro = (i) => (i && !/portugu/i.test(i) ? `Vídeo em ${i}, explicado em português.` : '');
  // Relatório: a mesma tela cheia do mapa, com cara de documento, pronta para virar PDF.
  // Cortes do vídeo no relatório: o começo e o meio de cada assunto.
  const cortes = (d) => d.topicos.flatMap((x, i) => { if (x.t === null) return []; const fim = d.topicos.slice(i + 1).find((y) => y.t > x.t)?.t ?? Math.max(d.dura || 0, x.t + 20), meio = Math.round((x.t + fim) / 2); return [x.t, ...(meio - x.t > 25 ? [meio] : [])].map((t, k) => ({ id: folha.id, t, texto: `${i}.${k}` })); });
  function encheCortes(tela) {
    const x = FT['rel:' + folha.id], { id } = folha, vai = (t) => { fechaCheia(); if (id === atual()) pula(t); else abre(id, t); }; if (!x) return;
    const l = cortes(folha.d); tela.querySelectorAll('.cortes').forEach((c) => c.replaceChildren(...l.filter((i) => i.texto.split('.')[0] === c.dataset.i).map((i) => foto('rel:' + id, i, vai, 'r')).filter(Boolean)));
    const av = tela.querySelector('.avc'); av.hidden = !x.passo && !x.erro; av.className = 'avc' + (x.passo ? ' anda' : ''); av.textContent = x.passo || (x.erro ? 'Sem imagens: ' + x.erro : '');
  }
  function telaFolha() {
    const { id, d, titulo } = folha, vai = (t) => { fechaCheia(); if (id === atual()) pula(t); else abre(id, t); };
    const min = (t) => t === null ? null : h('button', { className: 'ver', title: 'Assistir neste minuto', ariaLabel: `Assistir em ${minuto(t)}`, onclick: () => vai(t) }, ic('play'), minuto(t));
    const parte = (nome, l) => l.length ? h('section', {}, h('h2', {}, nome), h('ul', {}, l.map((i) => h('li', {}, i.texto, min(i.t))))) : null;
    const pdf = () => {
      // só para imprimir: tira o YouTube da folha e devolve tudo depois
      const st = h('style', { media: 'print' }, 'html,body{overflow:visible!important;height:auto!important;background:#fff!important}body>*:not(#yvs-painel){display:none!important}'), nome = document.title, escuro = !claro();
      document.head.append(st); document.title = 'Relatório - ' + titulo; if (escuro) raiz.classList.add('claro');
      print(); setTimeout(() => { st.remove(); document.title = nome; if (escuro) raiz.classList.remove('claro'); }, 600); // o Chrome para aqui enquanto a janela de impressão está aberta
    };
    return h('div', { className: 'mapa', role: 'dialog', ariaModal: 'true', ariaLabel: 'Relatório do vídeo' }, h('div', { className: 'barra lin entre' }, h('h2', {}, 'Relatório do vídeo'), h('div', { className: 'lin' }, botaoCor(), h('button', { onclick: pdf }, 'Salvar em PDF'), h('button', { onclick: fechaCheia }, ic('fecha'), 'Fechar'))),
      h('article', { className: 'rel' }, h('header', {}, h('h1', {}, d.titulo), h('p', {}, titulo), estrangeiro(d.idioma) && h('p', {}, estrangeiro(d.idioma)), h('p', { className: 'avc', role: 'status', hidden: true })),
        h('section', {}, h('h2', {}, 'Resumo'), h('p', {}, d.resumo), d.cortado && h('p', {}, 'O vídeo é muito longo: li só a primeira parte.')), h('section', {}, h('h2', {}, 'Para quem serve'), h('p', {}, d.para_quem)),
        h('section', {}, h('h2', {}, 'O que o vídeo ensina'), d.topicos.map((x, i) => { const e = h('div', { className: 'top' }, h('b', {}, String(i + 1)), h('h3', {}, x.titulo, min(x.t)), h('div', {}, h('p', {}, x.texto), h('div', { className: 'cortes' }))); e.querySelector('.cortes').dataset.i = i; e.style.setProperty('--cor', `var(--r${(i % 6) + 1})`); return e; })),
        parte('Números citados', d.numeros), parte('Ferramentas, sites e pessoas', d.citados), h('section', {}, h('h2', {}, 'Como aplicar'), h('ol', {}, d.acoes.map((x) => h('li', {}, x)))), parte('Confira antes de confiar', d.atencao),
        h('section', {}, h('h2', {}, 'Interesse do autor'), h('p', {}, d.interesse)), h('small', {}, `Feito por IA a partir da fala do vídeo: https://www.youtube.com/watch?v=${id}. Pode ter erros; confira no minuto.`)));
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && (mapa || folha)) { e.stopPropagation(); fechaCheia(); } }, true);
  const abreFolha = (id) => { folha = { id, d: IA[id].relatorio, titulo: tituloPagina() }; const k = 'rel:' + id; if (!FT[k]?.feito) ilustra(k, cortes(folha.d), false, { chave: id, repete: true }); pinta(); sombra.querySelector('.mapa .barra button:last-child')?.focus(); };
  const abreMapa = (m, chave) => { mapa = m; mapaChave = chave; mapaFu = FU[chave]?.d || {}; mapaAbertos = null; pinta(); sombra.querySelector('.mapa .barra button')?.focus(); };
  function explica(id) {
    carregaFu(id); const x = IA[id] || { conversa: [] }, a = x.analise, ocupado = !!x.passo, F = FU[id].d;
    const guarda = () => muda((e) => { const l = (e.notas[id] ||= []), tem = new Set(l.map((n) => n.texto.split('\n')[0])); a.pontos.forEach((p) => { const c = F[p.texto]; if (!tem.has(p.texto)) l.push({ id: novoId(), t: p.t || 0, texto: p.texto + (c ? '\n' + [c.explica, c.exemplo && 'Exemplo: ' + c.exemplo, c.aplicar && 'Como aplicar: ' + c.aplicar].filter(Boolean).join('\n') : ''), titulo: tituloPagina() }); }); l.sort((m, n) => m.t - n.t); }).then(() => avisa('Pontos salvos nas anotações.'));
    if (x.abrindo) return h('div', { className: 'ia' });
    return h('div', { className: 'ia' },
      !a && !ocupado && h('p', {}, 'O Claude lê a fala do vídeo inteiro e mostra o mapa mental, o resumo, os pontos principais e o passo a passo. Funciona com vídeos em outros idiomas: a explicação sai em português.'),
      !a && h('button', { className: 'p', disabled: ocupado, onclick: () => entende(id) }, 'Entender este vídeo'),
      ocupado && !a && h('p', { role: 'status', className: 'anda' }, x.passo),
      x.erro && h('div', { className: 'quadro ia', role: 'alert' }, h('p', {}, x.erro), h('div', {}, h('button', { onclick: () => x.tentar() }, 'Tentar de novo'))),
      a && [h('button', { className: 'p', disabled: ocupado, onclick: () => (a.mapa ? abreMapa(a.mapa, id) : entende(id, true)) }, ic('mapa'), a.mapa ? 'Ver mapa mental' : 'Criar mapa mental'), h('button', { disabled: ocupado, onclick: () => (x.relatorio ? abreFolha(id) : relata(id)) }, ic('folha'), x.relatorio ? 'Ver relatório' : 'Criar relatório do vídeo'), h('button', { disabled: ocupado, onclick: () => entende(id, true) }, ic('refaz'), 'Entender de novo'), ocupado && h('p', { role: 'status', className: 'anda' }, x.passo), estrangeiro(a.idioma) && h('small', {}, estrangeiro(a.idioma)), h('h3', {}, 'Resumo'), h('p', {}, a.resumo), a.cortado && h('small', {}, 'O vídeo é muito longo: li só a primeira parte.'),
        h('h3', {}, 'Pontos principais'), avisoFu(id, itensDe(a, id), 'Ver o conteúdo completo de cada ponto'), h('div', { className: 'fio' }, a.pontos.map((i) => itemIA(i, F, id))),
        a.passos.length ? [h('h3', {}, 'Passo a passo'), h('div', { className: 'fio' }, a.passos.map((i) => itemIA(i, F, id)))] : null,
        h('div', { className: 'lin' }, h('button', { onclick: guarda }, 'Salvar pontos nas anotações'), x.relatorio && h('button', { className: 'x', disabled: ocupado, onclick: () => relata(id, true) }, 'Refazer relatório'))],
      x.conversa.map((c) => h('div', { className: 'q' }, h('h3', {}, c.pergunta), h('p', {}, c.resposta), c.minutos.length ? h('div', { className: 'lin', style: 'gap:2px;margin-left:-6px' }, c.minutos.map((t) => h('button', { className: 'm', onclick: () => pula(t) }, minuto(t)))) : null)),
      perg, h('div', { className: 'lin entre' }, h('small', { role: 'status' }, ocupado && a ? x.passo : ''), h('button', { disabled: ocupado, onclick: pergunta }, 'Perguntar')));
  }
  // Skill do módulo: a tarefa fica guardada, então trocar de página não perde o andamento.
  const SK = {};
  async function carregaSkill(mod) { if (SK[mod]) return; SK[mod] = {}; const k = 'sk:' + mod, g = (await chrome.storage.local.get(k))[k]; if (g) { SK[mod] = g; pinta(); if (g.job) segue(mod); } }
  const guardaSkill = (mod) => { const { pronta, job, rota, instalada, aberta } = SK[mod]; return chrome.storage.local.set({ ['sk:' + mod]: { pronta, job, rota, instalada, aberta } }); };
  async function segue(mod) {
    const x = SK[mod]; x.passo ||= 'Chamando o leitor...'; pinta();
    try {
      for (;;) {
        const r = await pede('trabalho', { job: x.job });
        if (r.estado === 'erro') throw new Error(r.erro);
        if (r.estado === 'pronto') { if (x.rota === 'instalar') x.instalada = r.dados.nome; else { const { fundo, ...resto } = r.dados, k = 'm-' + mod; x.pronta = resto; x.instalada = null; if (fundo) { (FU[k] ||= { d: {} }).d = fundo; await chrome.storage.local.set({ ['fu:' + k]: fundo }); } } break; }
        if (r.passo !== x.passo) { x.passo = r.passo; pinta(); }
        await new Promise((ok) => setTimeout(ok, 2000));
      }
    } catch (e) { x.erro = e.message; }
    x.job = x.passo = null; await guardaSkill(mod).catch(() => {}); pinta(); avisa(x.erro ? 'A skill não ficou pronta. Veja o motivo no painel.' : x.rota === 'instalar' ? 'Skill instalada no Claude Code.' : 'Skill pronta.');
  }
  async function mandaSkill(m, rota) {
    const x = SK[m.id] ||= {}; if (x.passo) return; x.erro = null; x.aberta = true; x.rota = rota; x.passo = 'Chamando o leitor...'; pinta();
    const notas = m.aulas.flatMap((a) => (E.notas[a.id] || []).map((n) => `${a.titulo}, ${minuto(n.t)}: ${n.texto}`));
    try { x.job = (await pede(rota, rota === 'instalar' ? { mod: m.id } : { mod: m.id, ids: m.aulas.map((a) => a.id), notas })).job; await guardaSkill(m.id); } catch (e) { x.erro = e.message; x.passo = null; return pinta(); }
    segue(m.id);
  }
  const rola = (id) => sombra.getElementById('sk-' + id)?.scrollIntoView({ block: 'nearest' });
  const abreSkill = (m) => { const x = SK[m.id] ||= {}, fechado = location.pathname === '/' && !abertos.has(m.id); abertos.add(m.id); if (x.pronta || x.passo || x.erro) { x.aberta = fechado || !x.aberta; pinta(); } else mandaSkill(m, 'criar-skill'); rola(m.id); };
  function fichaSkill(m, sempre) {
    const x = SK[m.id], p = x?.pronta; if (!x || !(sempre ? p || x.passo || x.erro : x.aberta)) return null; const ocupado = !!x.passo, chave = 'm-' + m.id; carregaFu(chave);
    // o texto da skill traz cada passo por extenso; as marcas [S1 3:33] ficam só na skill
    const lidos = p ? [...p.texto.matchAll(/^## \d+\. (.+)\n\n([\s\S]*?)\n\nDone when: (.+)$/gm)].map(([, t, c, f]) => ({ t, c: c.replace(/\s*\[S\d+ [\d:]+\]/g, ''), f })) : [];
    const passos = p && lidos.length === p.passos.length ? lidos.map((k) => h('li', {}, h('p', { className: 'tit' }, k.t), h('div', { className: 'cheio' }, h('p', {}, k.c), h('p', {}, h('b', {}, 'Pronto quando: '), k.f)))) : p?.passos.map((t) => h('li', {}, t));
    return h('div', { className: 'quadro ia', id: 'sk-' + m.id },
      ocupado && h('p', { role: 'status', className: 'anda' }, x.passo + ' Pode levar alguns minutos.'),
      x.erro && h('div', { className: 'ia', role: 'alert' }, h('p', {}, x.erro), h('div', { className: 'lin' }, h('button', { onclick: () => mandaSkill(m, x.rota || 'criar-skill') }, 'Tentar de novo'), h('button', { className: 'x', onclick: () => copia(m) }, 'Copiar pedido para o Claude Code'))),
      p && [h('h3', {}, p.titulo), h('p', {}, p.ideia), p.mapa && h('div', {}, h('button', { onclick: () => abreMapa(p.mapa, chave) }, 'Ver mapa mental')), p.mapa && avisoFu(chave, itensDe({ mapa: p.mapa }), 'Completar o mapa com o conteúdo de cada ideia'), h('ol', { className: 'passos' }, passos),
        h('small', {}, `${p.passos.length} passos e ${p.regras} regras, de ${p.videos} ${p.videos === 1 ? 'vídeo' : 'vídeos'}.` + (p.sem_legenda ? ` ${p.sem_legenda} sem legenda ficou de fora.` : '') + (p.tirados ? ` Tirei ${p.tirados} sem apoio nos vídeos.` : '')),
        h('details', {}, h('summary', {}, 'Ver a skill completa'), h('pre', {}, p.texto)),
        x.instalada ? h('p', { role: 'status' }, `Instalada. Abra o Claude Code e digite /${x.instalada}`) : h('div', {}, h('button', { className: 'p', disabled: ocupado, onclick: () => mandaSkill(m, 'instalar') }, 'Instalar no Claude Code')),
        h('div', { className: 'lin' }, h('button', { disabled: ocupado, onclick: () => { mandaSkill(m, 'criar-skill'); rola(m.id); } }, ic('refaz'), 'Refazer a skill'), h('button', { className: 'x', onclick: () => copia(m) }, 'Copiar pedido'))]);
  }
  // Fecho do painel: o que foi estudado vira skill, só deste vídeo ou do módulo inteiro.
  const soVideo = (id) => ({ id: 'v' + [...id].map((c) => c.charCodeAt(0).toString(16)).join(''), nome: tituloPagina(), aulas: [{ id, titulo: tituloPagina() }] });
  function fimSkill(id, mod) {
    const v = soVideo(id), dois = mod && mod.aulas.length > 1; carregaSkill(v.id);
    const cria = (m, rotulo, p) => { carregaSkill(m.id); const x = SK[m.id]; return x.pronta || x.passo || x.erro ? null : h('button', { className: p ? 'p' : '', onclick: () => mandaSkill(m, 'criar-skill') }, ic('skill'), rotulo); };
    return h('div', { className: 'fim' }, h('div', {}, h('h3', {}, 'Transformar aprendizado em skill'), h('small', {}, 'O Claude aprende o método e passa a executar para você.')),
      cria(v, 'Criar skill deste vídeo', true), fichaSkill(v, true),
      dois && [h('h3', {}, `Skill do módulo, com ${mod.aulas.length} vídeos`), cria(mod, 'Criar skill do módulo'), fichaSkill(mod, true)]);
  }
  // Uma linha no topo do painel diz o que está sendo feito, mesmo rolado ou minimizado.
  const andamento = (id, mod) => {
    const sk = [soVideo(id).id, mod?.id].map((k) => SK[k]?.passo).find(Boolean);
    return sk ? 'Skill: ' + sk : IA[id]?.passo || FU[id]?.passo || (FT[id]?.quieto ? '' : FT[id]?.passo) || '';
  };
  function lado(id) {
    const a = acha(E, id), n = E.notas[id] || [];
    let cima; const titulo = h('h3', { className: 'nome' }, tituloAgora());
    if (a) {
      const { mod, i } = a, au = mod.aulas[i], vai = (k) => muda((e) => { e.ultimo = { mod: mod.id }; }).then(() => abre(mod.aulas[k].id));
      cima = [h('div', {}, titulo, h('small', {}, `${mod.nome}: aula ${i + 1} de ${mod.aulas.length}, ${feitas(mod)} concluídas`)), trilho(mod, id, vai),
        h('div', { className: 'tres' }, h('button', { className: 'ic', ariaLabel: 'Aula anterior', title: 'Aula anterior', disabled: !i, onclick: () => vai(i - 1) }, ic('ant')), h('button', { onclick: () => conclui(mod.id, id, !au.feita) }, au.feita && ic('ok'), au.feita ? 'Aula concluída' : 'Concluir aula'), h('button', { className: 'ic', ariaLabel: 'Próxima aula', title: 'Próxima aula', disabled: i >= mod.aulas.length - 1, onclick: () => vai(i + 1) }, ic('prox')))];
    } else if (!guardando) {
      cima = h('div', {}, titulo, h('div', { style: 'margin-top:8px' }, h('button', { className: 'mini', onclick: () => { guardando = true; pinta(); sombra.querySelector('.lado select')?.focus(); } }, ic('mais'), 'Guardar em um módulo')));
    } else {
      const sel = h('select', { ariaLabel: 'Módulo' }, E.modulos.map((m) => h('option', { value: m.id }, m.nome)), h('option', { value: '' }, 'Criar um módulo novo'));
      if (escolha !== null && [...sel.options].some((o) => o.value === escolha)) sel.value = escolha;
      const ver = () => { nm.style.display = sel.value ? 'none' : ''; }; sel.onchange = () => { escolha = sel.value; ver(); }; ver();
      cima = [titulo, sel, nm, h('div', { className: 'lin' }, h('button', { onclick: async () => { const alvo = sel.value, nome = nm.value.trim(); if (!alvo && !nome) { nm.focus(); return avisa('Dê um nome ao módulo.'); } const d = await dados(id); guardando = false; muda((e) => { let m = e.modulos.find((x) => x.id === alvo); if (!m) { m = { id: novoId(), nome, aulas: [] }; e.modulos.push(m); } poeAulas(m, [d]); e.ultimo = { mod: m.id }; }); } }, 'Guardar'), h('button', { className: 'x', onclick: () => { guardando = false; pinta(); } }, 'Cancelar'))];
    }
    const mini = !!E.cfg.mini, corre = andamento(id, a?.mod), rot = mini ? 'Abrir painel' : 'Minimizar painel';
    const cab = h('div', { className: 'lin entre cab' + (corre ? ' corre' : '') }, h('button', { className: 'x', onclick: () => { if (mini) ajusta('mini', false); else location.href = 'https://www.youtube.com/#estudos'; } }, !mini && ic('volta'), 'Meus estudos'), h('div', { className: 'lin', style: 'gap:2px;flex-wrap:nowrap' }, !mini && botaoCor(true), h('button', { className: 'x ic', ariaLabel: rot, title: rot, onclick: () => ajusta('mini', !mini) }, ic(mini ? 'abre' : 'menos')), h('button', { className: 'x ic', ariaLabel: 'Esconder painel', title: 'Esconder painel', onclick: esconde }, ic('fecha'))), corre && h('p', { role: 'status', className: 'anda' }, corre));
    if (mini) return h('div', { className: 'lado mini' }, cab);
    return h('div', { className: 'lado' }, cab, cima,
      h('div', { className: 'abas', role: 'tablist' }, [['entender', 'Entender'], ['anotar', 'Anotar'], ['skill', 'Skill']].map(([k, t]) => h('button', { role: 'tab', ariaSelected: String(abaLado === k), onclick: () => { abaLado = k; pinta(); } }, t))),
      abaLado === 'entender' ? explica(id) : abaLado === 'skill' ? fimSkill(id, a?.mod) : [rasc, h('div', { className: 'lin entre' }, h('small', {}, 'O minuto é salvo junto.'), h('button', { onclick: salvaNota }, 'Salvar')), n.length ? h('div', { className: 'fio' }, n.map((x) => nota(id, x))) : null]);
  }
  // Lê a playlist aberta. Só entram os vídeos que o YouTube já carregou na tela.
  const daPlaylist = () => { const v = new Map(); document.querySelectorAll('ytd-browse[page-subtype=playlist] a[href*="/watch?v="], ytd-playlist-video-renderer a[href*="/watch?v="]').forEach((a) => { const id = idsDoTexto(a.href)[0], t = (a.getAttribute('title') || (a.id === 'video-title' || a.closest('h3') ? a.textContent : '') || '').trim(); if (id && /[?&]index=/.test(a.href) && (t || !v.has(id))) v.set(id, t || v.get(id)); }); return [...v]; };
  async function importa() {
    const l = daPlaylist(); if (!l.length) return avisa('Não achei vídeos aqui. Role a playlist até o fim e tente de novo.');
    avisa(`Importando ${l.length} vídeos...`);
    const aulas = await Promise.all(l.map(async ([id, titulo]) => (titulo ? { id, titulo } : dados(id)))), id = novoId(), nome = tituloPagina();
    await muda((e) => { const m = { id, nome, aulas: [] }; poeAulas(m, aulas); e.modulos.push(m); }); avisa(`Módulo criado com ${l.length} aulas.`);
  }
  // O painel fica ao lado do menu do YouTube, aberto ou recolhido, e nunca por baixo dele.
  const encaixa = () => {
    const hm = sombra.querySelector('.home'); if (!hm) return;
    const menu = document.querySelector('ytd-app[guide-persistent-and-visible] #guide') ? 240 : document.querySelector('ytd-mini-guide-renderer')?.offsetWidth || 0;
    hm.style.left = menu + 'px';
  };
  const claro = () => E.cfg.tema === 'claro' || (E.cfg.tema !== 'escuro' && !document.documentElement.hasAttribute('dark'));
  // Alça na borda esquerda: puxar alarga o painel, dois cliques voltam ao tamanho normal. As setas do teclado também servem.
  let puxando = false; const LARG = 376, limite = (v) => Math.round(Math.min(Math.max(v, 320), 960, innerWidth - 56));
  const puxa = h('div', { className: 'puxa', tabIndex: 0, title: 'Puxe para aumentar o painel. Dois cliques voltam ao normal.', ariaLabel: 'Largura do painel' });
  puxa.setAttribute('role', 'separator'); puxa.ariaOrientation = 'vertical'; puxa.ariaValueMin = '320'; puxa.ariaValueMax = '960';
  const alarga = (v) => { raiz.style.setProperty('--larg', v + 'px'); puxa.ariaValueNow = String(v); poePuxa(); };
  const poePuxa = () => { const l = sombra.querySelector('.lado:not(.mini)'); puxa.hidden = !l; if (!l) return; const b = l.getBoundingClientRect(); puxa.style.cssText = `left:${b.left - 11}px;top:${b.top}px;height:${b.height}px`; };
  puxa.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); puxa.setPointerCapture(e.pointerId); puxando = true; puxa.classList.add('on'); });
  puxa.addEventListener('pointermove', (e) => { if (puxando) alarga(limite(innerWidth - 20 - e.clientX - (innerWidth - document.documentElement.clientWidth))); });
  const larga = () => { if (!puxando) return; puxando = false; puxa.classList.remove('on'); ajusta('larg', +puxa.ariaValueNow || LARG); };
  puxa.addEventListener('pointerup', larga); puxa.addEventListener('pointercancel', larga);
  puxa.addEventListener('dblclick', () => ajusta('larg', LARG));
  puxa.addEventListener('keydown', (e) => { const d = { ArrowLeft: 40, ArrowRight: -40 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); ajusta('larg', limite((E.cfg.larg || LARG) + d)); } });
  function pinta() {
    if (solta || puxando) return;
    raiz.classList.toggle('claro', claro());
    if (atual()) carregaIA(atual()); E.modulos.forEach((m) => carregaSkill(m.id));
    const topo = sombra.querySelector('.home')?.scrollTop || 0, topoLado = sombra.querySelector('.lado')?.scrollTop || 0, foco = sombra.activeElement, av = sombra.querySelector('.av'), id = atual();
    const ini = location.pathname === '/'; let tela = null;
    if (ini) tela = vista === 'aberto' ? inicio() : null; // a página inicial é do YouTube: os estudos só abrem a pedido
    else if (id) tela = E.cfg.painel ? lado(id) : pil();
    else if (location.pathname === '/playlist') tela = h('button', { className: 'pil', onclick: importa }, 'Importar playlist para os estudos');
    const mp = (mapa || folha) && (sombra.querySelector('.mapa') || (mapa ? telaMapa() : telaFolha())), topoMapa = mp?.scrollTop || 0; // o mapa aberto não é refeito
    mp?.querySelector('.cor').replaceWith(botaoCor()); if (tela) tela.inert = !!mp; // com o mapa aberto, o Tab não passeia por trás dele
    const botoes = () => [...raiz.querySelectorAll('button,a,select,summary,input')], nomeDe = (x) => x.tagName + (x.ariaLabel || x.textContent), at = sombra.activeElement, lista = botoes(), pos = lista.indexOf(at), igual = pos < 0 ? 0 : lista.slice(0, pos).filter((x) => nomeDe(x) === nomeDe(at)).length;
    if (folha && mp) encheCortes(mp); casa.style.zIndex = mp ? 2030 : 2019; raiz.replaceChildren(...[tela, tela?.matches('.lado:not(.mini)') && puxa, mp, av].filter(Boolean)); puxa.inert = !!mp; alarga(E.cfg.larg || LARG);
    if (foco?.isConnected) foco.focus({ preventScroll: true }); else if (pos >= 0 && !at.isConnected) { const n = botoes(); (n.filter((x) => nomeDe(x) === nomeDe(at))[igual] || n[pos])?.focus({ preventScroll: true }); } const ld = sombra.querySelector('.lado'); if (ld) ld.scrollTop = topoLado; if (mp) mp.scrollTop = topoMapa; const hm = sombra.querySelector('.home'); if (hm) { hm.scrollTop = topo; encaixa(); }
    casa.style.display = document.fullscreenElement ? 'none' : '';
  }

  raiz.addEventListener('keydown', (e) => { // setas entre as abas
    const t = e.target.closest?.('[role=tab]'), d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!t || !d) return;
    const l = [...t.parentElement.children], n = l[(l.indexOf(t) + d + l.length) % l.length], nome = n.textContent; e.preventDefault(); n.click(); [...raiz.querySelectorAll('[role=tab]')].find((x) => x.textContent === nome)?.focus();
  });
  // Ao carregar, o YouTube puxa o cursor para o player. Se a pessoa estava digitando e não clicou fora, o cursor volta para o campo.
  let gesto = 0; const marca = (e) => { if (e.type === 'pointerdown' || e.key === 'Tab' || e.key === 'Escape') gesto = Date.now(); };
  document.addEventListener('pointerdown', marca, true); document.addEventListener('keydown', marca, true);
  raiz.addEventListener('focusout', (e) => { const c = e.target; if (e.relatedTarget?.id === 'movie_player' && c.matches('textarea,input') && Date.now() - gesto > 300) setTimeout(() => c.isConnected && c.focus({ preventScroll: true })); });
  document.body.append(casa);
  // Depois de uma atualização, esta aba perde a ligação com a extensão: em vez de botões mortos, um aviso com a saída.
  let solta = false;
  const viva = () => { try { return !!chrome.runtime?.id; } catch { return false; } };
  const confere = () => { if (solta || viva()) return; solta = true; raiz.replaceChildren(h('div', { className: 'lado', role: 'alert', style: 'padding:20px' }, h('h3', {}, 'A extensão foi atualizada'), h('p', {}, 'Recarregue a página para continuar. Seus estudos estão salvos.'), h('button', { className: 'p', onclick: () => location.reload() }, ic('refaz'), 'Recarregar página'))); };
  // O #estudos é um pedido de uma vez só: abre e sai do endereço, para o botão voltar não cair nesta tela de novo.
  const pedeInicio = () => { if (location.pathname === '/' && location.hash === '#estudos') { vista = 'aberto'; history.replaceState(history.state, '', '/' + location.search); } };
  pedeInicio(); let url = location.href;
  const fechaInicio = () => { if (vista) { vista = ''; pinta(); } };
  document.addEventListener('click', (e) => { if (e.target.closest?.('a[href="/"]')) fechaInicio(); }, true); // logo e "Início" do YouTube
  addEventListener('pageshow', (e) => { if (e.persisted) fechaInicio(); });
  const chegou = () => { if (url !== location.href) { if (location.pathname !== '/' || new URL(url).pathname !== '/') vista = ''; pedeInicio(); url = location.href; mapa = folha = mapaAbertos = null; rasc.value = ''; perg.value = ''; nm.value = ''; escolha = null; guardando = false; velho = [visto, Date.now()]; pinta(); } if (tituloAgora() !== visto) { visto = tituloAgora() || visto; pinta(); } };
  // Abriu um vídeo e ficou nele por 4 segundos: a leitura começa sozinha, uma vez por vídeo. Painel fechado no X ou aba escondida não gasta nada.
  let naTela = null, desde = 0; const ja = new Set();
  async function sozinho() {
    const id = atual(); if (id !== naTela) { naTela = id; desde = Date.now(); }
    if (!id || ja.has(id) || !E.cfg.sozinho || !E.cfg.painel || document.hidden || Date.now() - desde < 4000) return;
    ja.add(id); const k = 'ia:' + id, a = IA[id]?.analise || (await chrome.storage.local.get(k))[k]?.analise;
    if (!a) return void entende(id);
    if (IA[id]?.passo) return; await carregaFu(id); const l = itensDe(a, id);
    aprofunda(id, l.filter((i) => !FU[id].d[i.texto])); ilustra(id, l);
  }
  document.addEventListener('yt-navigate-finish', chegou); setInterval(() => { confere(); if (!solta) { chegou(); encaixa(); sozinho(); if (!puxando) poePuxa(); } }, 700);
  document.addEventListener('fullscreenchange', pinta);
  addEventListener('resize', () => { encaixa(); poePuxa(); setTimeout(encaixa, 150); });
  new MutationObserver(pinta).observe(document.documentElement, { attributes: true, attributeFilter: ['dark'] });
  document.addEventListener('keydown', (e) => { if (e.altKey && e.code === 'KeyN' && atual() && E.cfg.painel) { e.preventDefault(); if (abaLado !== 'anotar') { abaLado = 'anotar'; pinta(); } rasc.focus(); } });
  chrome.storage.onChanged.addListener((m) => {
    if (!m.estudos) return; const antes = E; E = { ...VAZIO(), ...m.estudos.newValue }; E.cfg = { ...VAZIO().cfg, ...E.cfg };
    const semDias = (e) => JSON.stringify({ ...e, dias: 0 }); // só o tempo mudou: não redesenha, para não atrapalhar quem digita
    if (semDias(antes) !== semDias(E)) pinta();
  });
  // Conta o tempo assistido só em vídeos dos módulos, com o vídeo tocando e sem anúncio.
  let ant = null;
  setInterval(() => {
    if (solta) return; const v = video(), id = atual(), a = id && acha(E, id); if (!v || !a || v.paused || anuncio()) { ant = null; return; }
    const agora = Date.now(), s = ant ? Math.min(10, (agora - ant) / 1000) : 0; ant = agora;
    const fim = v.duration > 0 && v.currentTime / v.duration >= 0.95, au = a.mod.aulas[a.i];
    if (s) muda((e) => { e.dias[dia()] = Math.round((e.dias[dia()] || 0) + s); if (fim && !au.feita) { const x = e.modulos.find((m) => m.id === a.mod.id)?.aulas.find((y) => y.id === id); if (x) x.feita = true; } });
  }, 5000);
  pega().then((e) => { E = e; pinta(); });
})();
