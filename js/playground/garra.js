/* 02 · Máquina de garra. Livros bons (nota 4,5 ou 5) e ruins (nota 3 ou menos), com as notas reais do ano.
   Posição na vitrine: x e y em % (y = altura da base), r = rotação, w = largura em % da vitrine. */
(function () {
  const LIVROS = [
    {livro: 'Em Guarda', autor: 'William Lane Craig', capa: 'imagens/capa-07.jpg', nota: 5},
    {livro: 'Vamos Comprar um Poeta', autor: 'Afonso Cruz', capa: 'imagens/capa-vamos-comprar-um-poeta.jpg', nota: 5},
    {livro: 'Storytelling com Dados', autor: 'Cole Nussbaumer Knaflic', capa: 'imagens/capa-02.webp', nota: 5},
    {livro: 'O Animal Social', autor: 'Elliot e Joshua Aronson', capa: 'imagens/capa-03.jpg', nota: 5},
    {livro: 'O Deus Pródigo', autor: 'Timothy Keller', capa: 'imagens/capa-05.jpg', nota: 5},
    {livro: 'Duna', autor: 'Frank Herbert', capa: 'imagens/capa-duna.jpg', nota: 4.5},
    {livro: 'O Conto da Aia', autor: 'Margaret Atwood', capa: 'imagens/capa-o-conto-da-aia.jpg', nota: 4.5},
    {livro: 'Eu que Nunca Conheci os Homens', autor: 'Jacqueline Harpman', capa: 'imagens/capa-06.jpg', nota: 4.5},
    {livro: 'A Lâmina Mais Cortante', autor: 'Rebeca Sousa', capa: 'imagens/capa-a-lamina-mais-cortante.jpg', nota: 2},
    {livro: 'O Nariz', autor: 'Nikolai Gógol', capa: 'imagens/capa-o-nariz.jpg', nota: 2.5},
    {livro: 'Fausto', autor: 'Del Candeias', capa: 'imagens/capa-fausto.jpg', nota: 2.5},
    {livro: 'Um Sopro de Vida', autor: 'Clarice Lispector', capa: 'imagens/capa-04.jpg', nota: 3}
  ];
  // 12 lugares na pilha: fileira de trás, fileira da frente e dois deitados por cima
  const LUGARES = [
    {x: 33, y: 19, r: -7}, {x: 47, y: 21, r: 5}, {x: 61, y: 18, r: -4}, {x: 75, y: 20, r: 8}, {x: 89, y: 18, r: -5},
    {x: 28, y: 0, r: 4}, {x: 42.5, y: 0, r: -6}, {x: 57, y: 0, r: 3}, {x: 71.5, y: 0, r: -5}, {x: 86, y: 0, r: 6},
    {x: 46, y: 43, r: 84}, {x: 73, y: 42, r: -80}
  ];
  const LARG = 14;           // largura do livro, em % da vitrine
  const SAIDA = 10;          // centro da saída, em %
  let raiz, vitrine, garra, cabo, livrosEl, status, cartao, W = 0, H = 0;
  let gx = 50, gy = 0, estado = 'livre', dir = 0, pegou = null, ultimo = 0, premios = 0, micos = 0, abre = 1;
  const nf = n => String(n).replace('.', ',');

  function medir() { const r = vitrine.getBoundingClientRect(); W = r.width; H = r.height; }
  function caixa(b) { // em px, a partir de baixo
    const w = LARG / 100 * W, h = w * 1.5;
    return {esq: b.x / 100 * W - w / 2, dir: b.x / 100 * W + w / 2, base: b.y / 100 * H, topo: b.y / 100 * H + (Math.abs(b.r) > 45 ? w : h), w, h};
  }
  function desenhaLivro(b) {
    const el = b.el, w = LARG / 100 * W;
    el.style.width = w + 'px';
    el.style.left = (b.px ?? b.x / 100 * W - w / 2) + 'px';
    el.style.bottom = (b.py ?? b.y / 100 * H + (Math.abs(b.r) > 45 ? -w * .25 : 0)) + 'px';
    el.style.transform = 'rotate(' + (b.rr ?? b.r) + 'deg)';
  }
  function desenhaGarra() {
    garra.style.transform = 'translateX(' + (gx / 100 * W) + 'px)';
    cabo.style.height = gy + 'px';
    garra.style.setProperty('--y', gy + 'px');
    garra.style.setProperty('--cw', cabeca() + 'px');
    garra.style.setProperty('--abre', abre);
  }
  function repor() {
    estado = 'livre'; pegou = null; gx = 50; gy = 0; abre = 1; cartao.hidden = true;
    livrosEl.innerHTML = '';
    const ordem = PG.mistura(LIVROS);
    raiz._pilha = ordem.map((l, i) => {
      const el = document.createElement('div'); el.className = 'gr-livro';
      el.innerHTML = '<img src="' + l.capa + '" alt="" draggable="false">';
      el.style.zIndex = i < 5 ? 1 : i < 10 ? 2 : 3;
      livrosEl.appendChild(el);
      return Object.assign({el, fora: false}, l, LUGARES[i]);
    });
    medir(); raiz._pilha.forEach(desenhaLivro); desenhaGarra();
    status.textContent = '';
  }
  function placar() { raiz.querySelector('.gr-premios').textContent = premios; raiz.querySelector('.gr-micos').textContent = micos; }

  function alvo() { // livro mais alto embaixo da garra
    const x = gx / 100 * W;
    let melhor = null;
    raiz._pilha.forEach(b => {
      if (b.fora) return; const c = caixa(b);
      if (x > c.esq - c.w * .15 && x < c.dir + c.w * .15 && (!melhor || c.topo > melhor.c.topo)) melhor = {b, c};
    });
    return melhor;
  }
  function solta() {
    if (estado !== 'livre') return;
    estado = 'descendo'; dir = 0;
    const a = alvo();
    raiz._alvo = a;
    raiz._fundo = a ? H - a.c.topo + a.c.h * .18 - 6 - cabeca() * .74 : H - 10 - cabeca() * .74;
  }
  function cabeca() { return Math.max(52, Math.min(110, W * .15)); }
  function passo(t) {
    const dt = Math.min(.05, (t - (ultimo || t)) / 1000); ultimo = t;
    const vx = 40, vy = H * .9;
    if (estado === 'livre' && dir) gx = Math.max(SAIDA + 4, Math.min(93, gx + dir * vx * dt));
    else if (estado === 'descendo') {
      gy += vy * dt;
      if (gy >= raiz._fundo) { gy = raiz._fundo; estado = 'fechando'; raiz._t = 0; }
    } else if (estado === 'fechando') {
      raiz._t += dt; abre = Math.max(0, 1 - raiz._t / .35);
      if (raiz._t > .5) {
        const a = raiz._alvo;
        if (a) {
          const meio = (a.c.esq + a.c.dir) / 2, erro = Math.abs(gx / 100 * W - meio) / a.c.w;
          // bem no meio segura firme; de lado pode escorregar
          const firme = erro < .22 ? .9 : erro < .45 ? .45 : .12;
          pegou = {b: a.b, cai: Math.random() > firme ? .25 + Math.random() * .5 : 2, dx: meio - gx / 100 * W};
          a.b.el.classList.add('preso'); a.b.el.style.zIndex = 6;
        }
        estado = 'subindo';
      }
    } else if (estado === 'subindo') {
      gy -= vy * .7 * dt;
      if (pegou && pegou.cai < 1 && gy < raiz._fundo * (1 - pegou.cai)) larga(true);
      if (gy <= 0) { gy = 0; estado = pegou ? 'indo' : 'voltando'; }
    } else if (estado === 'indo') {
      gx -= vx * .9 * dt;
      if (gx <= SAIDA) { gx = SAIDA; estado = 'abrindo'; raiz._t = 0; }
    } else if (estado === 'abrindo') {
      raiz._t += dt; abre = Math.min(1, raiz._t / .3);
      if (raiz._t > .25 && pegou) cai();
    } else if (estado === 'voltando') {
      abre = Math.min(1, abre + dt * 3); if (abre >= 1) estado = 'livre';
    }
    if (pegou && (estado === 'subindo' || estado === 'indo' || estado === 'abrindo')) {
      const b = pegou.b, w = LARG / 100 * W;
      b.px = gx / 100 * W + pegou.dx * .5 - w / 2;
      b.py = H - (6 + gy + cabeca() * .74 - w * 1.5 * .18) - w * 1.5;
      b.rr = b.r * .4; desenhaLivro(b);
    }
    desenhaGarra();
    requestAnimationFrame(passo);
  }
  function larga(escorregou) {
    const b = pegou.b; pegou = null;
    b.el.classList.remove('preso'); b.el.classList.add('volta');
    b.px = b.py = b.rr = undefined; desenhaLivro(b);
    setTimeout(() => b.el.classList.remove('volta'), 600);
    b.el.style.zIndex = 2;
    if (escorregou) status.textContent = 'Escorregou! A garra é fraquinha, igual às de verdade.';
  }
  function cai() {
    const b = pegou.b; pegou = null; b.fora = true;
    b.el.classList.remove('preso'); b.el.classList.add('caindo');
    b.py = -W * .3; desenhaLivro(b);
    estado = 'resultado';
    setTimeout(() => mostra(b), 650);
  }
  function mostra(b) {
    const bom = b.nota >= 4.5;
    if (bom) premios++; else micos++;
    placar();
    cartao.className = 'gr-cartao ' + (bom ? 'bom' : 'ruim');
    cartao.innerHTML = '<p class="gr-selo">' + (bom ? 'Prêmio!' : 'Mico!') + '</p><img src="' + b.capa + '" alt=""><div><h3>' + b.livro + '</h3><p>' + b.autor + '</p><p class="gr-nota">nota ' + nf(b.nota) + ' de 5</p></div><button type="button">Jogar de novo</button>';
    cartao.hidden = false;
    cartao.querySelector('button').focus();
    cartao.querySelector('button').addEventListener('click', () => {
      cartao.hidden = true; abre = 1; gy = 0; estado = 'livre'; status.textContent = '';
      if (raiz._pilha.every(x => x.fora)) { status.textContent = 'Você esvaziou a máquina!'; }
    });
  }

  PG.jogos.garra = {
    iniciar(el) {
      raiz = el; vitrine = el.querySelector('.gr-vitrine'); garra = el.querySelector('.gr-garra'); cabo = el.querySelector('.gr-cabo');
      livrosEl = el.querySelector('.gr-livros'); status = el.querySelector('.pg-status'); cartao = el.querySelector('.gr-cartao');
      const seg = (btn, d) => {
        const on = e => { e.preventDefault(); if (estado === 'livre') dir = d; btn.classList.add('ap'); };
        const off = () => { if (dir === d) dir = 0; btn.classList.remove('ap'); };
        btn.addEventListener('pointerdown', on); ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => btn.addEventListener(t, off));
      };
      seg(el.querySelector('.gr-esq'), -1); seg(el.querySelector('.gr-dir'), 1);
      el.querySelector('.gr-pegar').addEventListener('click', solta);
      el.querySelector('[data-gr="repor"]').addEventListener('click', repor);
      document.addEventListener('keydown', e => {
        if (el.hidden || !cartao.hidden) return;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); if (estado === 'livre') dir = e.key === 'ArrowLeft' ? -1 : 1; }
        if (e.key === ' ' || e.key === 'Enter') { if (e.target.closest && e.target.closest('button:not(.gr-pegar)')) return; e.preventDefault(); solta(); }
      });
      document.addEventListener('keyup', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') dir = 0; });
      new ResizeObserver(() => { medir(); if (raiz._pilha) raiz._pilha.forEach(b => { if (!b.fora && !b.el.classList.contains('preso')) desenhaLivro(b); }); }).observe(vitrine);
      repor(); placar();
      requestAnimationFrame(passo);
    },
    aoMostrar() { requestAnimationFrame(() => { medir(); if (raiz._pilha) raiz._pilha.forEach(b => { if (!b.fora) desenhaLivro(b); }); }); }
  };
})();
