/* 06 · Forca dos clássicos: títulos famosos, letra por letra. Seis erros e o leitor dorme. */
(function () {
  const TITULOS = [
    {t: 'Dom Casmurro', a: 'Machado de Assis'}, {t: 'Orgulho e Preconceito', a: 'Jane Austen'},
    {t: 'Cem Anos de Solidão', a: 'Gabriel García Márquez'}, {t: 'O Pequeno Príncipe', a: 'Antoine de Saint-Exupéry'},
    {t: 'Crime e Castigo', a: 'Fiódor Dostoiévski'}, {t: 'A Metamorfose', a: 'Franz Kafka'},
    {t: 'Vidas Secas', a: 'Graciliano Ramos'}, {t: 'O Alienista', a: 'Machado de Assis'},
    {t: 'Frankenstein', a: 'Mary Shelley'}, {t: 'Dom Quixote', a: 'Miguel de Cervantes'},
    {t: 'A Hora da Estrela', a: 'Clarice Lispector'}, {t: 'O Cortiço', a: 'Aluísio Azevedo'},
    {t: 'Moby Dick', a: 'Herman Melville'}, {t: 'O Morro dos Ventos Uivantes', a: 'Emily Brontë'},
    {t: 'Macunaíma', a: 'Mário de Andrade'}, {t: 'Grande Sertão: Veredas', a: 'João Guimarães Rosa'},
    {t: 'A Revolução dos Bichos', a: 'George Orwell'}, {t: 'Ensaio sobre a Cegueira', a: 'José Saramago'},
    {t: 'O Grande Gatsby', a: 'F. Scott Fitzgerald'}, {t: 'Drácula', a: 'Bram Stoker'}
  ];
  const MAX = 6;
  let raiz, palavra, teclado, status, livro, atual, fila = [], certas, erros, acabou;
  const letra = c => PG.sem(c);

  // o leitor pega no sono aos poucos: luz do abajur cai, sala escurece, olhos fecham, cabeça tomba
  const LUZ = [.34, .28, .22, .16, .1, .05, 0], ESCURO = [0, .08, .16, .24, .32, .4, .5], CAB = [0, 0, 3, 6, 10, 15, 22];
  function sono() {
    const e = Math.min(erros, MAX);
    livro.style.setProperty('--luz', LUZ[e]); livro.style.setProperty('--escuro', ESCURO[e]); livro.style.setProperty('--cab', CAB[e] + 'deg');
    livro.dataset.olho = e >= 4 ? 'fechado' : e >= 2 ? 'meio' : 'aberto';
    livro.dataset.e = e;
  }
  function monta() {
    if (!fila.length) fila = PG.mistura(TITULOS);
    atual = fila.pop(); certas = new Set(); erros = 0; acabou = false; status.textContent = '';
    raiz.querySelector('.fo-autor').hidden = true; raiz.querySelector('.fo-autor').textContent = 'de ' + atual.a;
    raiz.querySelector('[data-fo="dica"]').disabled = false;
    livro.classList.remove('perdeu', 'ganhou'); sono();
    teclado.querySelectorAll('button').forEach(b => { b.disabled = false; b.className = ''; });
    desenha();
  }
  function desenha() {
    palavra.innerHTML = atual.t.split(' ').map(p => '<span class="fo-pal">' + [...p].map(c => {
      if (!/[a-zà-ÿ]/i.test(c)) return '<i class="fo-sinal">' + c + '</i>';
      const ok = certas.has(letra(c)) || acabou;
      return '<i class="' + (ok ? 'ok' : '') + (acabou && !certas.has(letra(c)) ? ' faltou' : '') + '">' + (ok ? c.toUpperCase() : '') + '</i>';
    }).join('') + '</span>').join('');
    raiz.querySelector('.fo-erros').textContent = erros + '/' + MAX;
  }
  function chuta(l) {
    if (acabou) return;
    const b = teclado.querySelector('[data-l="' + l + '"]'); if (!b || b.disabled) return;
    b.disabled = true;
    const tem = [...letra(atual.t)].includes(l);
    b.className = tem ? 'certa' : 'errada';
    if (tem) certas.add(l);
    else { erros++; sono(); }
    const faltam = [...letra(atual.t)].filter(c => /[A-Z]/.test(c) && !certas.has(c));
    if (!faltam.length) { acabou = true; livro.classList.add('ganhou'); status.textContent = 'Acertou! É ' + atual.t + ', de ' + atual.a + '.'; }
    else if (erros >= MAX) { acabou = true; livro.classList.add('perdeu'); status.textContent = 'O leitor dormiu. Era ' + atual.t + ', de ' + atual.a + '.'; }
    desenha();
  }
  PG.jogos.forca = {
    iniciar(el) {
      raiz = el; palavra = el.querySelector('.fo-palavra'); teclado = el.querySelector('.fo-teclado'); status = el.querySelector('.pg-status'); livro = el.querySelector('.fo-cena');
      teclado.innerHTML = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(l => '<button type="button" data-l="' + l + '">' + l + '</button>').join('');
      teclado.addEventListener('click', e => { const b = e.target.closest('button'); if (b) chuta(b.dataset.l); });
      document.addEventListener('keydown', e => { if (el.hidden || e.ctrlKey || e.metaKey || e.altKey) return; const l = letra(e.key); if (/^[A-Z]$/.test(l)) chuta(l); });
      el.querySelector('[data-fo="nova"]').addEventListener('click', monta);
      el.querySelector('[data-fo="dica"]').addEventListener('click', e => { raiz.querySelector('.fo-autor').hidden = false; e.currentTarget.disabled = true; });
      monta();
    }
  };
})();
