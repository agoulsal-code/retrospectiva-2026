/* Playground literário: troca de jogos sem sair da página (#cruzadas, #garra, #memoria, #minado) */
window.PG = {jogos: {}, prontos: {}};
(function () {
  const telas = document.querySelectorAll('[data-tela]');
  const botoes = document.querySelectorAll('.pg-bt');
  const menu = document.querySelector('.pg-menu');

  function mostra() {
    const nome = location.hash.slice(1);
    const existe = PG.jogos[nome] ? nome : 'inicio';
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

  // a ficha: cai na máquina e os botões de cima piscam
  const moeda = document.querySelector('.pg-moeda');
  moeda.addEventListener('click', () => {
    moeda.classList.remove('cai'); void moeda.offsetWidth; moeda.classList.add('cai');
    const inicio = document.querySelector('.pg-inicio');
    const pisca = inicio.querySelector('.pg-pisca');
    setTimeout(() => { pisca.textContent = 'Escolha um jogo'; inicio.classList.add('escolhe'); }, 350);
    menu.classList.remove('chama'); void menu.offsetWidth; menu.classList.add('chama');
    setTimeout(() => { moeda.classList.remove('cai'); }, 1600);
  });

  PG.mistura = function (a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  PG.sem = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
})();
