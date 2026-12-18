/* 01 · Palavras cruzadas. Para trocar palavras, gere uma nova grade e ajuste PALAVRAS (linha, coluna, direção). */
(function () {
  const LIN = 13, COL = 12;
  const PALAVRAS = [
    {p: 'AUDIOBOOK', l: 0, c: 1, d: 'H', dica: 'Dá pra ler lavando a louça'},
    {p: 'DISTOPIA', l: 0, c: 3, d: 'V', dica: 'Futuro que deu muito errado, mas rende ótimos livros'},
    {p: 'ESTANTE', l: 2, c: 2, d: 'H', dica: 'Onde os livros esperam a sua vez (às vezes, por anos)'},
    {p: 'RESSACA', l: 2, c: 0, d: 'V', dica: '___ literária: quando um livro acaba e nenhum outro serve'},
    {p: 'CAPITULO', l: 2, c: 11, d: 'V', dica: 'Só mais um ___ e eu durmo'},
    {p: 'SINOPSE', l: 4, c: 0, d: 'H', dica: 'Resumo na contracapa'},
    {p: 'SPOILER', l: 5, c: 8, d: 'V', dica: 'Aquilo que ninguém pediu pra saber antes do fim'},
    {p: 'VAMPIRO', l: 6, c: 6, d: 'V', dica: 'O conde de Bram Stoker'},
    {p: 'MARCADOR', l: 7, c: 2, d: 'H', dica: 'Segura a página enquanto você dorme'},
    {p: 'EPILOGO', l: 9, c: 5, d: 'H', dica: 'O que vem depois do fim'},
    {p: 'GANCHO', l: 12, c: 1, d: 'H', dica: 'Fim de capítulo que obriga a ler só mais um'}
  ];
  let raiz, grade, status, cel = {}, atual = null, dir = 'H';
  const k = (l, c) => l + ',' + c;
  const casas = w => [...w.p].map((_, i) => w.d === 'H' ? k(w.l, w.c + i) : k(w.l + i, w.c));

  function monta() {
    // numeração na ordem de leitura
    const inicios = [...new Set(PALAVRAS.map(w => k(w.l, w.c)))].sort((a, b) => { const [al, ac] = a.split(',').map(Number), [bl, bc] = b.split(',').map(Number); return al - bl || ac - bc; });
    PALAVRAS.forEach(w => { w.n = inicios.indexOf(k(w.l, w.c)) + 1; });
    const certa = {};
    PALAVRAS.forEach(w => casas(w).forEach((x, i) => { certa[x] = w.p[i]; }));
    grade.style.setProperty('--c', COL); grade.style.setProperty('--r', LIN);
    grade.innerHTML = '';
    cel = {};
    for (let l = 0; l < LIN; l++) for (let c = 0; c < COL; c++) {
      const d = document.createElement('div');
      d.className = 'cw-cel';
      const id = k(l, c);
      if (certa[id]) {
        d.classList.add('on');
        const n = inicios.indexOf(id);
        if (n > -1) d.innerHTML = '<b>' + (n + 1) + '</b>';
        const inp = document.createElement('input');
        inp.maxLength = 2; inp.autocomplete = 'off'; inp.autocapitalize = 'characters'; inp.spellcheck = false;
        inp.setAttribute('aria-label', 'linha ' + (l + 1) + ', coluna ' + (c + 1));
        d.appendChild(inp);
        cel[id] = {d, inp, certa: certa[id], l, c};
        inp.addEventListener('focus', () => seleciona(id, false));
        inp.addEventListener('mousedown', () => { if (atual === id) { dir = dir === 'H' ? 'V' : 'H'; setTimeout(() => seleciona(id, false)); } });
        inp.addEventListener('input', () => { const v = PG.sem(inp.value).replace(/[^A-Z]/g, ''); inp.value = v.slice(-1); limpaMarcas(); if (inp.value) anda(1); confereFeitas(); });
        inp.addEventListener('keydown', e => tecla(e, id));
      }
      grade.appendChild(d);
    }
    // dicas
    const caixa = raiz.querySelector('.cw-dicas');
    caixa.innerHTML = ['H', 'V'].map(d => '<div><h3>' + (d === 'H' ? 'Horizontais' : 'Verticais') + '</h3><ol>' +
      PALAVRAS.filter(w => w.d === d).sort((a, b) => a.n - b.n).map(w => '<li data-p="' + w.p + '"><b>' + w.n + '</b>' + w.dica + ' <small>(' + w.p.length + ')</small></li>').join('') + '</ol></div>').join('');
    caixa.querySelectorAll('li').forEach(li => li.addEventListener('click', () => {
      const w = PALAVRAS.find(x => x.p === li.dataset.p); dir = w.d;
      const vazia = casas(w).find(x => !cel[x].inp.value) || casas(w)[0];
      cel[vazia].inp.focus(); seleciona(vazia, true);
    }));
  }
  function palavraDe(id, d) { return PALAVRAS.find(w => w.d === d && casas(w).includes(id)); }
  function seleciona(id, manter) {
    atual = id;
    if (!palavraDe(id, dir)) dir = dir === 'H' ? 'V' : 'H';
    const w = palavraDe(id, dir);
    Object.values(cel).forEach(x => x.d.classList.remove('palavra', 'atual'));
    if (w) casas(w).forEach(x => cel[x].d.classList.add('palavra'));
    cel[id].d.classList.add('atual');
    raiz.querySelectorAll('.cw-dicas li').forEach(li => li.classList.toggle('ativa', !!w && li.dataset.p === w.p));
  }
  function anda(passo) {
    if (!atual) return;
    const w = palavraDe(atual, dir); if (!w) return;
    const lista = casas(w); let i = lista.indexOf(atual) + passo;
    while (i >= 0 && i < lista.length && cel[lista[i]].inp.readOnly) i += passo;  // pula letras travadas
    if (i >= 0 && i < lista.length) cel[lista[i]].inp.focus();
  }
  function tecla(e, id) {
    const {l, c} = cel[id];
    const mov = {ArrowRight: [0, 1, 'H'], ArrowLeft: [0, -1, 'H'], ArrowDown: [1, 0, 'V'], ArrowUp: [-1, 0, 'V']}[e.key];
    if (mov) {
      e.preventDefault();
      if (dir !== mov[2] && palavraDe(id, mov[2])) { dir = mov[2]; seleciona(id); return; }
      let nl = l + mov[0], nc = c + mov[1];
      while (nl >= 0 && nl < LIN && nc >= 0 && nc < COL) { if (cel[k(nl, nc)]) { cel[k(nl, nc)].inp.focus(); return; } nl += mov[0]; nc += mov[1]; }
    } else if (cel[id].inp.readOnly && /^[a-zà-ÿ]$/i.test(e.key)) { e.preventDefault(); anda(1); }
    else if (e.key === 'Backspace' && (!cel[id].inp.value || cel[id].inp.readOnly)) { e.preventDefault(); anda(-1); if (atual !== id && !cel[atual].inp.readOnly) cel[atual].inp.value = ''; }
    else if (e.key === 'Tab') { /* deixa o navegador seguir */ }
  }
  function limpaMarcas() { Object.values(cel).forEach(x => x.d.classList.remove('errado')); status.textContent = ''; }
  function confereFeitas() {
    let todas = true;
    PALAVRAS.forEach(w => {
      const ok = casas(w).every(x => cel[x].inp.value === cel[x].certa);
      if (!ok) todas = false;
      else casas(w).forEach(x => { cel[x].inp.readOnly = true; cel[x].d.classList.add('travada'); cel[x].d.classList.remove('errado'); });
      const li = raiz.querySelector('.cw-dicas li[data-p="' + w.p + '"]'); if (li) li.classList.toggle('feita', ok);
    });
    if (todas) { Object.values(cel).forEach(x => x.d.classList.add('certo')); status.textContent = 'Grade completa. Pode ir para a próxima ficha.'; }
  }
  function conferir() {
    let erros = 0, vazias = 0;
    Object.values(cel).forEach(x => {
      if (!x.inp.value) { vazias++; return; }
      if (x.inp.readOnly) return;
      const ruim = x.inp.value !== x.certa; x.d.classList.toggle('errado', ruim); if (ruim) erros++;
    });
    status.textContent = erros ? erros + (erros > 1 ? ' letras erradas' : ' letra errada') + ' em vermelho.' : vazias ? 'Até aqui, tudo certo. Faltam ' + vazias + ' casas.' : '';
    confereFeitas();
  }
  function revelaLetra() {
    let alvo = atual && cel[atual] && cel[atual].inp.value !== cel[atual].certa ? atual : null;
    if (!alvo) { const w = atual && palavraDe(atual, dir); alvo = (w ? casas(w) : Object.keys(cel)).find(x => cel[x].inp.value !== cel[x].certa) || Object.keys(cel).find(x => cel[x].inp.value !== cel[x].certa); }
    if (!alvo) return;
    cel[alvo].inp.value = cel[alvo].certa; cel[alvo].d.classList.remove('errado'); cel[alvo].inp.focus(); confereFeitas();
  }
  PG.jogos.cruzadas = {
    iniciar(el) {
      raiz = el; grade = el.querySelector('.cw-grade'); status = el.querySelector('.pg-status');
      monta();
      el.querySelector('[data-cw="conferir"]').addEventListener('click', conferir);
      el.querySelector('[data-cw="letra"]').addEventListener('click', revelaLetra);
      el.querySelector('[data-cw="limpar"]').addEventListener('click', () => { atual = null; dir = 'H'; status.textContent = ''; monta(); });
    }
  };
})();
