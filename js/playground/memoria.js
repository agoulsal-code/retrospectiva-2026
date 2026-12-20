/* 03 · Jogo da memória: capa + autor. bg/fg/ac são as cores tiradas da própria capa. */
(function () {
  const PARES = [
    {livro: 'Duna', autor: 'Frank Herbert', capa: 'imagens/capa-duna.jpg', bg: '#977956', fg: '#F2EBE0', ac: '#4F413A'},
    {livro: 'Eu que Nunca Conheci os Homens', autor: 'Jacqueline Harpman', capa: 'imagens/capa-06.jpg', bg: '#F8E926', fg: '#2F2375', ac: '#8A3476'},
    {livro: 'Vamos Comprar um Poeta', autor: 'Afonso Cruz', capa: 'imagens/capa-vamos-comprar-um-poeta.jpg', bg: '#3296D2', fg: '#F2F2F0', ac: '#8A6E7B'},
    {livro: 'A Arte da Guerra', autor: 'Sun Tzu', capa: 'imagens/capa-a-arte-da-guerra.jpg', bg: '#D62628', fg: '#F2F2F0', ac: '#DD7F4F'},
    {livro: 'Diário do Subsolo', autor: 'Fiódor Dostoiévski', capa: 'imagens/capa-diario-do-subsolo.jpg', bg: '#CA7C89', fg: '#482E32', ac: '#482E32'},
    {livro: 'O Animal Social', autor: 'Elliot e Joshua Aronson', capa: 'imagens/capa-03.jpg', bg: '#34687D', fg: '#F2F2F0', ac: '#918677'},
    {livro: 'Drácula', autor: 'Bram Stoker', capa: 'imagens/capa-dracula.jpg', bg: '#EFEFEF', fg: '#1C1A1A', ac: '#A19D9D'},
    {livro: 'Blade Runner', autor: 'Philip K. Dick', capa: 'imagens/capa-blade-runner.jpg', bg: '#130F13', fg: '#F9F19B', ac: '#B34071'}
  ];
  let raiz, grade, status, abertas = [], jogadas = 0, feitos = 0, trava = false, fim;

  function monta() {
    abertas = []; jogadas = 0; feitos = 0; trava = false; status.textContent = ''; fim.hidden = true;
    raiz.querySelector('.me-achados').innerHTML = '';
    placar();
    const cartas = PG.mistura(PARES.flatMap((p, i) => [{i, tipo: 'capa'}, {i, tipo: 'autor'}]));
    grade.innerHTML = cartas.map(c => {
      const p = PARES[c.i];
      const frente = c.tipo === 'capa'
        ? '<span class="me-frente"><img src="' + p.capa + '" alt="Capa de ' + p.livro + '"></span>'
        : '<span class="me-frente me-autor" style="--bg:' + p.bg + ';--fg:' + p.fg + ';--ac:' + p.ac + ';--k:' + Math.max(...p.autor.split(' ').map(w => w.length)) + '"><small>escreveu</small><strong>' + p.autor + '</strong><em></em></span>';
      return '<button type="button" class="me-carta" data-i="' + c.i + '" aria-label="Carta virada"><span class="me-verso" aria-hidden="true">?</span>' + frente + '</button>';
    }).join('');
    grade.querySelectorAll('.me-carta').forEach(b => b.addEventListener('click', () => vira(b)));
  }
  function placar() {
    raiz.querySelector('.me-jog').textContent = jogadas;
    raiz.querySelector('.me-par').textContent = feitos + '/' + PARES.length;
  }
  function vira(b) {
    if (trava || b.classList.contains('virada') || b.classList.contains('feita')) return;
    b.classList.add('virada'); b.removeAttribute('aria-label');
    abertas.push(b); PG.som('vira');
    if (abertas.length < 2) return;
    jogadas++;
    const [a, c] = abertas; abertas = [];
    if (a.dataset.i === c.dataset.i) {
      feitos++;
      [a, c].forEach(x => { x.classList.remove('virada'); x.classList.add('feita'); });
      const p = PARES[a.dataset.i];
      const li = document.createElement('li'); li.style.setProperty('--ac', p.bg);
      li.innerHTML = '<span><i>' + p.livro + '</i>, ' + p.autor + '</span>';
      raiz.querySelector('.me-achados').appendChild(li);
      status.textContent = 'Par!'; PG.som('acerto');
      if (feitos === PARES.length) setTimeout(() => {
        PG.som('vitoria');
        fim.querySelector('small').textContent = 'Os 8 pares em ' + jogadas + ' jogadas.';
        fim.hidden = false; fim.querySelector('button').focus();
      }, 600);
    } else {
      trava = true; status.textContent = '';
      setTimeout(() => { [a, c].forEach(x => x.classList.add('nao')); PG.som('erro'); }, 450);
      setTimeout(() => { [a, c].forEach(x => { x.classList.remove('virada', 'nao'); x.setAttribute('aria-label', 'Carta virada'); }); trava = false; }, 1100);
    }
    placar();
  }
  PG.jogos.memoria = {
    iniciar(el) {
      raiz = el; grade = el.querySelector('.me-grade'); status = el.querySelector('.pg-status');
      fim = document.createElement('div'); fim.className = 'pg-fim'; fim.hidden = true;
      fim.innerHTML = '<div><p>Todos os pares!</p><small></small><button type="button">Jogar de novo</button></div>';
      el.appendChild(fim);
      fim.querySelector('button').addEventListener('click', monta);
      el.querySelector('[data-me="limpar"]').addEventListener('click', monta);
      monta();
    }
  };
})();
