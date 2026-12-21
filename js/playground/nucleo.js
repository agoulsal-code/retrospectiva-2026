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
    // ao trocar de jogo, enquadra a tela a partir do topo (placar, número, título e descrição)
    if (antes !== existe && tela.getBoundingClientRect().top < 0) {
      const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
      requestAnimationFrame(() => tela.scrollIntoView({behavior: calmo ? 'auto' : 'smooth', block: 'start'}));
    }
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
  const fenda = inicio.querySelector('.pg-fenda'), ficha = moeda.querySelector('.ficha');
  let inserindo = false, creditos = 0;
  function destrava(anima) {
    atalhos.classList.remove('is-travado'); menu.classList.remove('is-travado');
    fenda.classList.add('com-credito');
    fenda.querySelector('.pg-fenda__txt').textContent = creditos + (creditos === 1 ? ' crédito' : ' créditos');
    if (anima) { atalhos.classList.add('is-abrindo'); setTimeout(() => atalhos.classList.remove('is-abrindo'), 1400); }
    atalhos.querySelectorAll('a').forEach(a => { a.removeAttribute('aria-disabled'); a.removeAttribute('tabindex'); });
    pisca.textContent = 'Escolha um jogo'; inicio.classList.add('escolhe');
    moeda.setAttribute('aria-label', 'Inserir mais uma ficha');
  }
  // jogo travado: a ficha balança para chamar atenção (no menu de cima, volta para a tela inicial)
  function chama(e) {
    if (!atalhos.classList.contains('is-travado')) return;
    e.preventDefault();
    if (PG.atual !== 'inicio') location.hash = '';
    moeda.classList.remove('chama'); void moeda.offsetWidth; moeda.classList.add('chama');
  }
  atalhos.addEventListener('click', chama);
  menu.addEventListener('click', e => { if (e.target.closest('.pg-bt')) chama(e); });
  // inserir a ficha: ela para de girar, fica de lado (de perfil), desce até a fenda e some lá dentro.
  // a fenda acende, os jogos ganham cor um por um e a ficha não volta.
  moeda.addEventListener('click', () => {
    if (inserindo) return;
    inserindo = true;
    const m = getComputedStyle(ficha).transform, v = m && m !== 'none' ? m.slice(m.indexOf('(') + 1).split(',').map(parseFloat) : [1, 0, 0];
    const ang = Math.atan2(-v[2], v[0]) * 180 / Math.PI;            // ângulo atual do giro (rotateY)
    const perfil = Math.ceil((ang - 90) / 180) * 180 + 90 + 180;    // próxima posição de perfil, meia volta adiante
    ficha.style.animation = 'none'; ficha.style.transform = 'rotateY(' + ang + 'deg)';
    void ficha.offsetWidth;
    ficha.style.transition = 'transform .5s cubic-bezier(.3,.7,.3,1)'; ficha.style.transform = 'rotateY(' + perfil + 'deg)';
    const rm = moeda.getBoundingClientRect(), rf = fenda.querySelector('.pg-fenda__boca').getBoundingClientRect();
    const desce = rf.top + rf.height / 2 - (rm.top + rm.height / 2);
    setTimeout(() => {
      ficha.style.transition = 'transform .42s cubic-bezier(.5,0,.9,.6), opacity .14s linear .3s';
      ficha.style.transform = 'translateY(' + (desce + rm.height * .3) + 'px) scale(.6) rotateY(' + perfil + 'deg)';
      ficha.style.opacity = '0';
    }, 520);
    setTimeout(() => { fenda.classList.remove('engoliu'); void fenda.offsetWidth; fenda.classList.add('engoliu'); }, 880);
    // a ficha entra e uma nova aparece girando no lugar (as fichas são infinitas); cada uma soma um crédito
    setTimeout(() => {
      creditos++; destrava(atalhos.classList.contains('is-travado') || creditos === 1); inserindo = false;
      try { sessionStorage.setItem('pg-creditos', creditos); } catch (e) {}
      ficha.style.transition = 'none'; ficha.style.opacity = ''; ficha.style.transform = ''; ficha.style.animation = '';
      moeda.classList.remove('volta'); void moeda.offsetWidth; moeda.classList.add('volta'); setTimeout(() => moeda.classList.remove('volta'), 600);
    }, 1150);
  });

  // atualizar a página no meio do jogo não trava tudo de novo: a ficha vale até fechar a aba.
  // uma visita nova (outra aba, ou voltar outro dia) começa travada, com a brincadeira de inserir a ficha
  try { const guardados = +sessionStorage.getItem('pg-creditos') || 0; if (guardados > 0) { creditos = guardados; destrava(false); } } catch (e) {}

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
