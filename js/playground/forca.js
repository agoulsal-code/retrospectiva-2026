/* 04 · Forca dos clássicos: títulos famosos, letra por letra. Seis erros e a leitora dorme. */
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

  // a leitora pega no sono aos poucos (quadros desenhados): um quadro por número de erros, de 0 a 6.
  // no sexto erro o abajur apaga; se a pessoa acerta antes, ela desperta.
  const Q = n => 'imagens/forca/leitora-' + n + '.webp';
  const SONO = [Q('01'), Q('02'), Q('02'), Q('03'), Q('04'), Q('05'), Q('06')];
  // ao ganhar: despertando → retomando a leitura → feliz (o último quadro fica)
  const ACORDA = [Q('acordando'), Q('retomando'), Q('feliz')], PASSO = 450;
  [...new Set(SONO), ...ACORDA].forEach(src => { const im = new Image(); im.src = src; }); // já deixa todos carregados
  let quadro, fim, acordando = null;
  function mostra(src) { if (quadro.getAttribute('src') !== src) quadro.src = src; }
  function sono() {
    const e = Math.min(erros, MAX);
    clearTimeout(acordando); mostra(SONO[e]);
    livro.dataset.e = e;
  }
  // vitória: ela fica com o quadro sorrindo; a frase muda conforme o quanto ela quase dormiu
  const FRASE_GANHOU = ['Nem bocejou: terminou o capítulo de um fôlego só.', 'Piscou mais devagar, mas terminou o capítulo.',
    'Piscou mais devagar, mas terminou o capítulo.', 'Quase cochilou, mas o final prendeu ela.', 'Quase cochilou, mas o final prendeu ela.',
    'Por um triz! Acordou no susto para o último parágrafo.'];
  function desperta() {
    // quem ainda não cochilou pula o quadro de despertar
    const seq = erros >= 2 ? ACORDA : ACORDA.slice(1);
    clearTimeout(acordando);
    seq.forEach((src, i) => setTimeout(() => { if (acabou && livro.classList.contains('ganhou')) mostra(src); }, i * PASSO));
    return (seq.length - 1) * PASSO;
  }
  function placa(titulo, texto, botao, espera) {
    clearTimeout(acordando);
    acordando = setTimeout(() => {
      fim.innerHTML = '<p class="px-aviso__t">' + titulo + '</p><p class="px-aviso__txt">' + texto + '</p><button type="button">' + botao + '</button>';
      fim.hidden = false; fim.querySelector('button').addEventListener('click', monta);
    }, (espera || 0) + 500);
  }
  function monta() {
    if (!fila.length) fila = PG.mistura(TITULOS);
    atual = fila.pop(); certas = new Set(); erros = 0; acabou = false; status.textContent = '';
    raiz.querySelector('.fo-autor').hidden = true; raiz.querySelector('.fo-autor').textContent = 'de ' + atual.a;
    raiz.querySelector('[data-fo="dica"]').disabled = false;
    livro.classList.remove('perdeu', 'ganhou'); fim.hidden = true; sono();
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
    PG.som(tem ? 'acerto' : 'erro');
    const faltam = [...letra(atual.t)].filter(c => /[A-Z]/.test(c) && !certas.has(c));
    if (!faltam.length) { acabou = true; PG.som('vitoria'); const t = (livro.classList.add('ganhou'), desperta()); status.textContent = 'Acertou! É ' + atual.t + ', de ' + atual.a + '.';
      placa('Acordada!', '<b>' + atual.t + '</b>, de ' + atual.a + '. ' + FRASE_GANHOU[Math.min(erros, 5)], 'Outro título', t); }
    else if (erros >= MAX) { acabou = true; PG.som('derrota'); livro.classList.add('perdeu'); status.textContent = 'A leitora dormiu. Era ' + atual.t + ', de ' + atual.a + '.';
      placa('Boa noite…', 'Era <b>' + atual.t + '</b>, de ' + atual.a + '. Fica para amanhã.', 'Tentar outro'); }
    desenha();
  }
  PG.jogos.forca = {
    iniciar(el) {
      raiz = el; palavra = el.querySelector('.fo-palavra'); teclado = el.querySelector('.fo-teclado'); status = el.querySelector('.pg-status'); livro = el.querySelector('.fo-cena'); quadro = livro.querySelector('.fo-quadro');
      fim = document.createElement('div'); fim.className = 'px-aviso fo-fim'; fim.hidden = true; livro.after(fim);
      teclado.innerHTML = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(l => '<button type="button" data-l="' + l + '">' + l + '</button>').join('');
      teclado.addEventListener('click', e => { const b = e.target.closest('button'); if (b) chuta(b.dataset.l); });
      document.addEventListener('keydown', e => { if (el.hidden || e.ctrlKey || e.metaKey || e.altKey) return; const l = letra(e.key); if (/^[A-Z]$/.test(l)) chuta(l); });
      el.querySelector('[data-fo="nova"]').addEventListener('click', monta);
      el.querySelector('[data-fo="dica"]').addEventListener('click', e => { raiz.querySelector('.fo-autor').hidden = false; e.currentTarget.disabled = true; });
      monta();
    }
  };
})();
