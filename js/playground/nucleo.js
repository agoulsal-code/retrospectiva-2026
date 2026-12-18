/* Playground literário: troca de jogos sem sair da página (#memoria, #minado, #pilha, #forca, #resta, #minhoca, #voo, #capitulo) */
window.PG = {jogos: {}, prontos: {}, atual: 'inicio'};
(function () {
  const telas = document.querySelectorAll('[data-tela]');
  const botoes = document.querySelectorAll('.pg-bt');
  const menu = document.querySelector('.pg-menu');
  const topo = document.querySelector('.pg-topo');
  const tela = document.querySelector('.pg-tela');

  function mostra() {
    const nome = location.hash.slice(1);
    const existe = PG.jogos[nome] ? nome : 'inicio';
    const antes = PG.atual;
    if (antes !== existe && PG.jogos[antes] && PG.jogos[antes].aoSair) PG.jogos[antes].aoSair();
    PG.atual = existe;
    document.body.dataset.tela = existe;
    telas.forEach(t => { t.hidden = t.dataset.tela !== existe; });
    botoes.forEach(b => b.dataset.jogo === existe ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
    if (existe !== 'inicio' && !PG.prontos[existe]) {
      PG.prontos[existe] = true;
      PG.jogos[existe].iniciar(document.querySelector('[data-tela="' + existe + '"]'));
    }
    if (existe !== 'inicio' && PG.jogos[existe].aoMostrar) PG.jogos[existe].aoMostrar();
  }
  window.addEventListener('hashchange', mostra);
  document.addEventListener('DOMContentLoaded', mostra);

  // no celular, os botões de trocar de jogo ficam embaixo do jogo
  const celular = matchMedia('(max-width:640px)');
  function lugarDoMenu() {
    if (celular.matches) { if (menu.previousElementSibling !== tela) tela.after(menu); }
    else if (menu.parentElement !== topo) topo.appendChild(menu);
  }
  celular.addEventListener('change', lugarDoMenu); lugarDoMenu();

  // a ficha: os jogos começam travados (cinza). Inserir a ficha destrava e colore os botões.
  const moeda = document.querySelector('.pg-moeda');
  const inicio = document.querySelector('.pg-inicio');
  const pisca = inicio.querySelector('.pg-pisca');
  const atalhos = inicio.querySelector('.pg-atalhos');
  function destrava(anima) {
    atalhos.classList.remove('is-travado');
    if (anima) { atalhos.classList.add('is-abrindo'); setTimeout(() => atalhos.classList.remove('is-abrindo'), 1400); }
    atalhos.querySelectorAll('a').forEach(a => { a.removeAttribute('aria-disabled'); a.removeAttribute('tabindex'); });
    pisca.textContent = 'Escolha um jogo'; inicio.classList.add('escolhe');
    moeda.setAttribute('aria-label', 'Ficha inserida');
    try { sessionStorage.setItem('pg-ficha', '1'); } catch (e) {}
  }
  atalhos.addEventListener('click', e => { if (atalhos.classList.contains('is-travado')) { e.preventDefault(); moeda.classList.remove('chama'); void moeda.offsetWidth; moeda.classList.add('chama'); } });
  moeda.addEventListener('click', () => {
    moeda.classList.remove('cai'); void moeda.offsetWidth; moeda.classList.add('cai');
    const primeira = atalhos.classList.contains('is-travado');
    setTimeout(() => destrava(primeira), 420);
    setTimeout(() => { moeda.classList.remove('cai'); }, 1600);
  });
  try { if (sessionStorage.getItem('pg-ficha')) destrava(false); } catch (e) {}

  PG.mistura = function (a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  PG.sem = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();

  // telas em pixel: o canvas tem poucos pixels e cresce em múltiplos inteiros para caber na caixa
  PG.escala = function (cv, caixa, W, H) {
    const cheia = matchMedia('(min-width:900px) and (min-height:580px)').matches;
    const aw = caixa.clientWidth, ah = cheia ? caixa.clientHeight : innerHeight * .78;
    const r = Math.min(aw / W, ah / H);
    const k = r >= 4 ? Math.floor(r) : r;
    cv.style.width = Math.round(W * k) + 'px'; cv.style.height = Math.round(H * k) + 'px';
    return k;
  };
  // recorde guardado só neste navegador
  PG.recorde = function (chave, valor) {
    let r = 0; try { r = +localStorage.getItem('pg-rec-' + chave) || 0; } catch (e) {}
    if (valor != null && valor > r) { r = valor; try { localStorage.setItem('pg-rec-' + chave, r); } catch (e) {} }
    return r;
  };
})();
