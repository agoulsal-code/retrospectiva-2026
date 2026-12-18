/* PROPOSTA B · sprites de 8×8 nos botões e placar fixo no alto da tela */
(function () {
  const S = {
    cruzadas: ['11101110','10101010','11101110','00000000','11101110','10101010','11101110','00000000'],
    garra:    ['00011000','00011000','00111100','01111110','11000011','10000001','10000001','11000011'],
    memoria:  ['11110000','10011110','10110010','10110010','11110010','00010010','00011110','00000000'],
    minado:   ['00000110','00011001','00111100','01111110','01111110','01111110','00111100','00000000'],
    pilha:    ['00111100','00111100','11110000','11110000','00111111','00111111','11111100','11111100'],
    forca:    ['01111110','11000011','11011011','11011011','11011011','11011011','11000011','01111110'],
    resta:    ['00011000','00011000','00011000','11111111','11100111','00011000','00011000','00011000']
  };
  function spr(nome, cor) {
    const rects = S[nome].map((l, y) => [...l].map((c, x) => c === '1' ? '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>' : '').join('')).join('');
    return '<svg class="spr" viewBox="0 0 8 8" shape-rendering="crispEdges" fill="' + cor + '" aria-hidden="true">' + rects + '</svg>';
  }
  document.querySelectorAll('.pg-bt').forEach(a => {
    a.insertAdjacentHTML('afterbegin', spr(a.dataset.jogo, 'var(--spr, var(--cor))'));
    a.addEventListener('click', () => {});
  });
  document.querySelectorAll('.pg-atalhos a').forEach(a => a.insertAdjacentHTML('afterbegin', spr(a.getAttribute('href').slice(1), 'currentColor')));
  const tela = document.querySelector('.pg-tela');
  tela.insertAdjacentHTML('afterbegin', '<div class="pg-hud" aria-hidden="true"><span>1UP</span><span>PLAYGROUND <b>LITERÁRIO</b></span><span>FICHAS <b>∞</b></span></div>');
  // sprite do botão ativo fica na cor do texto
  const pinta = () => document.querySelectorAll('.pg-bt').forEach(a => a.querySelector('.spr').setAttribute('fill', a.getAttribute('aria-current') ? 'var(--tinta)' : 'var(--spr, var(--cor))'));
  window.addEventListener('hashchange', () => setTimeout(pinta)); setTimeout(pinta, 50);
  // placar do alto mostra o jogo da vez
  const NOMES = {cruzadas: '01 · CRUZADAS', garra: '02 · GARRA', memoria: '03 · MEMÓRIA', minado: '04 · CAMPO MINADO', pilha: '05 · A PILHA', forca: '06 · FORCA', resta: '07 · RESTA UM'};
  const meio = tela.querySelector('.pg-hud span:nth-child(2)');
  const hud = () => { const j = location.hash.slice(1); meio.innerHTML = NOMES[j] ? '<b>' + NOMES[j] + '</b>' : 'PLAYGROUND <b>LITERÁRIO</b>'; };
  window.addEventListener('hashchange', hud); hud();
})();
