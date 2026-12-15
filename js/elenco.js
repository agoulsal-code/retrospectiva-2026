/* Elenco de apoio — quebra-cabeça de arrastar e encaixar */
(function () {
  // ============ DADOS: edite aqui ============
  // ordem = posição no quebra-cabeça montado (2 colunas x 2 linhas, da esquerda para a direita)
  // imagem (opcional): PNG que substitui o ícone desenhado, ex.: imagem: 'imagens/elenco/cafe.png'
  const PECAS = [
    { nome: 'Café',                cor: '#3A1C12', tinta: '#F2F2F0', imagem: 'imagens/elenco/cafe.webp?v=1', icone: 'M6 12h16v7a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7z M22 14h2a3 3 0 0 1 0 6h-2 M11 4c-1.5 2 1.5 3 0 5 M16 4c-1.5 2 1.5 3 0 5' },
    { nome: 'Um livro',            cor: '#D4112E', tinta: '#F2F2F0', imagem: 'imagens/elenco/livro.webp?v=1', icone: 'M4 8c4-2 8-2 12 1v17c-4-3-8-3-12-1z M28 8c-4-2-8-2-12 1v17c4-3 8-3 12-1z' },
    { nome: 'Um docinho',          cor: '#CBA6F7', tinta: '#171719', imagem: 'imagens/elenco/docinho.webp?v=1', imagemEstilo: 'width:88%;height:60%;transform:rotate(-16deg) translateY(-4%)', icone: 'M10 16a6 6 0 1 0 12 0a6 6 0 1 0-12 0 M10 16l-6-5v10z M22 16l6-5v10z' },
    { nome: 'Música instrumental', cor: '#1A2FA0', tinta: '#F2F2F0', imagem: 'imagens/elenco/musica-instrumental.webp?v=1', icone: 'M12 24V8l12-3v15 M6 24a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M18 20a3 3 0 1 0 6 0a3 3 0 1 0-6 0' },
  ];
  // FOTO (opcional): aparece por cima do quebra-cabeça montado, numa transição. Vazio = sem foto.
  // PROVISÓRIA: foto gerada por IA, trocar pela foto real (quadrada).
  const FOTO = 'imagens/elenco/foto-final.webp?v=2';
  const FRASE = ['Pronta para', 'mais uma', 'página.', 'Ou 2.'];
  const NOTA = 'Afinal, sou leitora por persistência, não por vocação.';   // post-it que cola depois da frase   // a última linha sai em itálico
  const COLS = 2, LINHAS = 2;
  const IMA = .38;      // quão perto (em fração da peça) precisa soltar para encaixar
  const GIRO = 11;      // inclinação máxima das peças soltas, em graus
  const SEMENTE = 4;
  // ==========================================
  const raiz = document.getElementById('elenco');
  if (!raiz) return;
  const tab = raiz.querySelector('.quebra-tabuleiro'), status = raiz.querySelector('.quebra-status');
  const bEmb = raiz.querySelector('[data-quebra="embaralhar"]'), bMontar = raiz.querySelector('[data-quebra="montar"]');
  const NS = 'http://www.w3.org/2000/svg';
  let sem = SEMENTE * 9301 + 49297;
  const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647;

  // encaixes: +1 = a peça da esquerda/de cima tem o "dente", -1 = tem o "buraco"
  const dH = [[1], [-1]];               // entre colunas, por linha
  const dV = [[-1, 1]];                 // entre linhas, por coluna
  const lados = (r, c) => ({
    cima:  r === 0 ? 0 : -dV[r - 1][c],
    dir:   c === COLS - 1 ? 0 : dH[r][c],
    baixo: r === LINHAS - 1 ? 0 : dV[r][c],
    esq:   c === 0 ? 0 : -dH[r][c - 1],
  });
  // curva do dente, para um lado de comprimento 1 (y negativo = para fora)
  const DENTE = [[.35, 0], ['C', .40, 0, .43, -.05, .39, -.10], ['C', .34, -.18, .40, -.25, .50, -.25], ['C', .60, -.25, .66, -.18, .61, -.10], ['C', .57, -.05, .60, 0, .65, 0], [1, 0]];
  function caminho(S, l) {
    const lados4 = [
      [l.cima,  (u, v) => [u * S, v * S]],
      [l.dir,   (u, v) => [S - v * S, u * S]],
      [l.baixo, (u, v) => [S - u * S, S - v * S]],
      [l.esq,   (u, v) => [v * S, S - u * S]],
    ];
    let d = 'M0,0';
    lados4.forEach(([s, f]) => {
      if (!s) { const [x, y] = f(1, 0); d += ` L${x},${y}`; return; }
      DENTE.forEach(p => {
        if (p[0] === 'C') { const a = f(p[1], p[2] * s), b = f(p[3], p[4] * s), c = f(p[5], p[6] * s); d += ` C${a} ${b} ${c}`; }
        else { const [x, y] = f(p[0], p[1] * s); d += ` L${x},${y}`; }
      });
    });
    return d + ' Z';
  }

  // onde a peça tem um "buraco" embaixo, o conteúdo sobe para o nome não ser cortado pelo dente da vizinha
  // (só embaixo, onde fica o nome; nos outros lados a imagem convive bem com o dente)
  const folga = l => l.baixo === -1 ? 'padding-top:3%;padding-bottom:24%' : '';
  const pecas = PECAS.map((p, i) => {
    const r = Math.floor(i / COLS), c = i % COLS;
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'peca';
    el.setAttribute('aria-label', `${p.nome}: peça do quebra-cabeça. Arraste até o encaixe ou aperte Enter para encaixar.`);
    el.style.setProperty('--tinta', p.tinta);
    el.style.setProperty('--atraso', (-rnd() * 4).toFixed(2) + 's');
    el.innerHTML = `<span class="peca-corpo"><svg class="peca-forma" aria-hidden="true"><path fill="${p.cor}"/></svg>` +
      `<span class="peca-rotulo" style="${folga(lados(r, c))}">${p.imagem ? `<img src="${p.imagem}" alt="" draggable="false"${p.imagemEstilo ? ` style="${p.imagemEstilo}"` : ''}>` : `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${p.icone}"/></svg>`}<span>${p.nome}</span></span></span>`;
    tab.appendChild(el);
    return { el, r, c, l: lados(r, c), x: 0, y: 0, giro: 0, pronta: false, sorteio: [rnd(), rnd(), (rnd() * 2 - 1)] };
  });

  let S = 120, P = 30, moldura = { x: 0, y: 0 };
  const molduraEl = document.createElement('div');
  molduraEl.className = 'quebra-moldura'; molduraEl.setAttribute('aria-hidden', 'true');
  tab.prepend(molduraEl);
  const fotoEl = document.createElement('div');
  fotoEl.className = 'quebra-foto'; fotoEl.setAttribute('role', 'img'); fotoEl.setAttribute('aria-label', 'Foto minha');
  if (FOTO) {
    fotoEl.style.backgroundImage = `url("${FOTO}")`;
    fotoEl.setAttribute('aria-label', 'Foto minha lendo. ' + FRASE.join(' ') + (NOTA ? ' ' + NOTA : ''));
    fotoEl.innerHTML = '<p class="quebra-frase" aria-hidden="true">' + FRASE.map((t, i) => i === FRASE.length - 1 ? `<i>${t}</i>` : `<span>${t}</span>`).join('') + '</p>' +
      (NOTA ? `<p class="quebra-nota" aria-hidden="true">${NOTA}</p>` : '');
    tab.appendChild(fotoEl);
  }

  const vagaDe = k => ({ x: moldura.x + k.c * S - P, y: moldura.y + k.r * S - P });
  function coloca(k) {
    k.el.style.transform = `translate(${k.x}px,${k.y}px) rotate(${k.giro}deg)`;
  }
  function espalha(k, i, W, H, lateral) {
    const larg = S + 2 * P;
    let x, y;
    if (lateral) {
      const ladoEsq = i % 2 === 0, linha = Math.floor(i / 2);
      const faixa = (W - COLS * S) / 2 - 2 * P;
      x = ladoEsq ? Math.max(0, (faixa - larg) * k.sorteio[0]) : W - larg - Math.max(0, (faixa - larg) * k.sorteio[0]);
      y = linha * (H - larg) + (k.sorteio[1] - .5) * 18;
    } else {
      // celular: duas peças acima da moldura e duas abaixo
      const col = i % 2, cel = W / 2, cima = i < 2;
      x = col * cel + (cel - larg) / 2 + (k.sorteio[0] - .5) * Math.max(0, cel - larg);
      y = cima ? k.sorteio[1] * 8 : H - larg - k.sorteio[1] * 8;
    }
    k.x = Math.min(Math.max(x, -P / 2), W - larg + P / 2);
    k.y = Math.min(Math.max(y, -P / 2), H - larg + P / 2);
    k.giro = k.sorteio[2] * GIRO;
  }
  // diminui a letra até o nome caber na peça sem cortar palavra
  function ajusta(k) {
    const r = k.el.querySelector('.peca-rotulo'), t = r.lastElementChild;
    let f = Math.round(S * .105 * 2) / 2; r.style.fontSize = f + 'px';
    while (f > 7 && t.scrollWidth > S * .86) { f -= .5; r.style.fontSize = f + 'px'; }
  }
  let lateral = true, ampliado = false;
  function mede(reembaralha) {
    const W = tab.clientWidth;
    S = W >= 620 ? Math.min(230, Math.floor(W / 5.7)) : Math.max(100, Math.min(150, Math.floor((W - 24) / 2.4)));
    // montado: o quadro cresce e o tabuleiro encolhe em volta dele
    if (ampliado) S = W >= 620 ? Math.min(330, Math.floor(W * .3)) : Math.floor((W - 8) / 2);
    P = Math.round(S * .26);
    const larg = S + 2 * P;
    lateral = (W - COLS * S) / 2 >= larg + P;
    let H = lateral ? Math.max(LINHAS * S + 2 * P + 40, 2 * larg * 1.08) : larg * 2 + LINHAS * S + 2 * P + 30;
    moldura = lateral ? null : { x: (W - COLS * S) / 2, y: larg + P + 12 };
    if (ampliado) { H = LINHAS * S + 24; moldura = { x: (W - COLS * S) / 2, y: 12 }; }
    tab.style.height = H + 'px';
    if (!moldura) moldura = { x: (W - COLS * S) / 2, y: (H - LINHAS * S) / 2 };
    Object.assign(molduraEl.style, { left: moldura.x + 'px', top: moldura.y + 'px', width: COLS * S + 'px', height: LINHAS * S + 'px' });
    Object.assign(fotoEl.style, { left: moldura.x + 'px', top: moldura.y + 'px', width: COLS * S + 'px', height: LINHAS * S + 'px' });
    const ordem = pecas.filter(k => !k.pronta);
    pecas.forEach(k => {
      k.el.style.width = k.el.style.height = larg + 'px';
      const svg = k.el.querySelector('.peca-forma');
      svg.setAttribute('viewBox', `${-P} ${-P} ${larg} ${larg}`);
      svg.querySelector('path').setAttribute('d', caminho(S, k.l));
      k.el.style.setProperty('--S', S + 'px'); k.el.style.setProperty('--P', P + 'px');
      ajusta(k);
      if (k.pronta) { const v = vagaDe(k); k.x = v.x; k.y = v.y; k.giro = 0; }
      coloca(k);
    });
    if (reembaralha !== false) {
      // ordem misturada, mas sempre a mesma
      const mistura = ordem.map((k, i) => [k, (i * 7 + 3) % ordem.length]).sort((a, b) => a[1] - b[1]).map(a => a[0]);
      mistura.forEach((k, i) => { espalha(k, i, W, H, lateral); coloca(k); });
    }
  }

  function confere() {
    const n = pecas.filter(k => k.pronta).length;
    const ok = n === pecas.length;
    raiz.classList.toggle('quebra-completo', ok);
    clearTimeout(confere.t); clearTimeout(confere.t2);
    if (!ok) { fotoEl.classList.remove('on'); if (ampliado) { ampliado = false; raiz.classList.remove('quebra-ampliado'); } }
    else {
      confere.t = setTimeout(() => { ampliado = true; raiz.classList.add('quebra-ampliado'); mede(false); }, 600);
      if (FOTO) confere.t2 = setTimeout(() => fotoEl.classList.add('on'), 1500);
    }
    status.textContent = ok ? 'Pronto: o elenco de apoio está completo.' : n ? `${n} de ${pecas.length} peças no lugar.` : 'Arraste as peças até o encaixe.';
  }
  function encaixa(k) {
    const v = vagaDe(k);
    k.x = v.x; k.y = v.y; k.giro = 0; k.pronta = true;
    k.el.classList.add('pronta'); coloca(k); confere();
  }
  let topo = 10;
  pecas.forEach(k => {
    k.el.addEventListener('pointerdown', e => {
      if (k.pronta || e.button > 0) return;
      e.preventDefault();
      k.el.setPointerCapture(e.pointerId);
      k.el.classList.add('arrastando'); k.el.style.zIndex = ++topo;
      const x0 = e.clientX - k.x, y0 = e.clientY - k.y;
      k.giro = 0; coloca(k);
      const move = ev => { k.x = ev.clientX - x0; k.y = ev.clientY - y0; coloca(k); };
      const solta = () => {
        k.el.removeEventListener('pointermove', move); k.el.removeEventListener('pointerup', solta); k.el.removeEventListener('pointercancel', solta);
        k.el.classList.remove('arrastando');
        const v = vagaDe(k);
        if (Math.hypot(k.x - v.x, k.y - v.y) < S * IMA) encaixa(k);
        else {
          const W = tab.clientWidth, H = tab.clientHeight, larg = S + 2 * P;
          k.x = Math.min(Math.max(k.x, -P), W - larg + P); k.y = Math.min(Math.max(k.y, -P), H - larg + P);
          k.giro = k.sorteio[2] * GIRO * .5; coloca(k);
        }
      };
      k.el.addEventListener('pointermove', move); k.el.addEventListener('pointerup', solta); k.el.addEventListener('pointercancel', solta);
    });
    k.el.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !k.pronta) { e.preventDefault(); k.el.style.zIndex = ++topo; encaixa(k); } });
  });
  bEmb.addEventListener('click', () => {
    clearTimeout(confere.t); clearTimeout(confere.t2); fotoEl.classList.remove('on');
    ampliado = false; raiz.classList.remove('quebra-ampliado');
    pecas.forEach(k => { k.pronta = false; k.el.classList.remove('pronta'); k.sorteio = [rnd(), rnd(), (rnd() * 2 - 1)]; });
    mede(); confere();
  });
  bMontar.addEventListener('click', () => {
    pecas.filter(k => !k.pronta).forEach((k, i) => setTimeout(() => { k.el.style.zIndex = ++topo; encaixa(k); }, i * 160));
  });
  let w0 = 0;
  new ResizeObserver(() => { const w = tab.clientWidth; if (w && w !== w0) { w0 = w; mede(); } }).observe(tab);
  if (document.fonts) document.fonts.ready.then(() => pecas.forEach(ajusta));
  confere();
})();
