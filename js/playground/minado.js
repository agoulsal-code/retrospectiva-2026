/* 04 · Campo minado de spoilers. Cada spoiler: livro, autor, capa, spoiler (texto) e comentario (opcional, na sua voz).
   Spoiler vazio aparece como "spoiler a escrever". */
(function () {
  const SPOILERS = [
    {livro: 'E Não Sobrou Nenhum', autor: 'Agatha Christie', capa: 'imagens/capa-08.jpg',
      spoiler: 'O assassino é o juiz Wargrave. Ele forja a própria morte no meio da história e, no fim, se mata de verdade. Tudo é explicado numa confissão que ele deixou numa garrafa jogada ao mar.', comentario: ''},
    {livro: 'Drácula', autor: 'Bram Stoker', capa: 'imagens/capa-dracula.jpg',
      spoiler: 'O conde é destruído no fim, pouco antes do pôr do sol: Jonathan Harker corta a garganta dele e Quincey Morris crava a faca no coração. Quincey morre logo depois, por causa dos ferimentos.', comentario: ''},
    {livro: 'O Conto da Aia', autor: 'Margaret Atwood', capa: 'imagens/capa-o-conto-da-aia.jpg',
      spoiler: 'A gente nunca descobre o que acontece com Offred: ela entra numa van sem saber se é resgate ou prisão. O epílogo revela que a história toda é a transcrição de fitas encontradas muitos anos depois.', comentario: ''},
    {livro: 'Duna', autor: 'Frank Herbert', capa: 'imagens/capa-duna.jpg', spoiler: 'Paul Atreides vence um duelo e fica com o trono. E vem casamento com a filha do imperador como parte do acordo. Mesmo já estando em um relacionamento bem sério...', comentario: ''},
    {livro: 'Eu que Nunca Conheci os Homens', autor: 'Jacqueline Harpman', capa: 'imagens/capa-06.jpg', spoiler: 'Todas as mulheres que escaparam de uma prisão subterrânea morrem, menos uma. Ela escreve sua história mas nunca descobre o que de fato aconteceu.', comentario: ''},
    {livro: 'A Estrada', autor: 'Cormac McCarthy', capa: 'imagens/capa-01.webp', spoiler: 'O pai morre. Depois de passar três dias ao lado do corpo, o garoto segue com outra família que o encontrou.', comentario: ''},
    {livro: 'Diário do Subsolo', autor: 'Fiódor Dostoiévski', capa: 'imagens/capa-diario-do-subsolo.jpg', spoiler: 'Quando finalmente o personagem principal recebe o amor da mulher que gostava, ele a rejeita e tenta humilhá-la, acabando sozinho mais uma vez. Vai entender...', comentario: ''},
    {livro: 'Blade Runner', autor: 'Philip K. Dick', capa: 'imagens/capa-blade-runner.jpg', spoiler: 'Sem romantismo. Os androides realmente são maus aqui. Deckard perde sua única cabra verdadeira por vingança da Rachael.', comentario: ''},
    {livro: 'A Cor que Caiu do Espaço', autor: 'H. P. Lovecraft', capa: 'imagens/capa-a-cor-que-caiu-do-espaco.jpg', spoiler: 'Toda a família Gardner é destruída pela entidade alienígena. A cor devora a vida da fazenda e sobe ao céu, mas Ammi vê um resto dela cair de volta no poço...', comentario: ''},
    {livro: 'As Intermitências da Morte', autor: 'José Saramago', capa: 'imagens/capa-as-intermitencias-da-morte.jpg', spoiler: 'A própria Morte passa a noite com um violoncelista e queima a carta que anunciava a morte dele. No dia seguinte, ninguém morre. Que noite.', comentario: ''}
  ];
  const N = 8, MINAS = SPOILERS.length;
  const MARCA = '<svg viewBox="0 0 6 8" aria-hidden="true"><path d="M0 0h6v8h-2v-2h-2v2h-2z"/></svg>';
  let raiz, grade, status, aviso, casas, comecou, acabou, modoMarca = false, abertas, atualMina, cara, relogio, segundos = 0;
  const tres = n => String(Math.max(-99, Math.min(999, n))).padStart(3, '0');
  const rosto = c => { if (cara) cara.dataset.cara = c; };
  function para() { clearInterval(relogio); relogio = null; }

  function vizinhos(i) {
    const l = Math.floor(i / N), c = i % N, v = [];
    for (let dl = -1; dl <= 1; dl++) for (let dc = -1; dc <= 1; dc++) {
      if (!dl && !dc) continue; const nl = l + dl, nc = c + dc;
      if (nl >= 0 && nl < N && nc >= 0 && nc < N) v.push(nl * N + nc);
    }
    return v;
  }
  function monta() {
    comecou = false; acabou = false; abertas = 0; status.textContent = '';
    para(); segundos = 0; raiz.querySelector('.mi-led-tempo').textContent = '000'; rosto('normal');
    grade.classList.remove('perdeu');
    casas = Array.from({length: N * N}, () => ({mina: -1, n: 0, aberta: false, marca: false}));
    grade.innerHTML = casas.map((_, i) => '<button type="button" class="mi-cel" data-i="' + i + '" aria-label="casa fechada"></button>').join('');
    placar();
  }
  function planta(seguro) {
    const proibidas = new Set([seguro, ...vizinhos(seguro)]);
    const livres = PG.mistura(casas.map((_, i) => i).filter(i => !proibidas.has(i)));
    const livros = PG.mistura(SPOILERS.map((_, i) => i));
    livres.slice(0, MINAS).forEach((i, k) => { casas[i].mina = livros[k]; });
    casas.forEach((x, i) => { x.n = vizinhos(i).filter(j => casas[j].mina > -1).length; });
    comecou = true;
    relogio = setInterval(() => { segundos++; raiz.querySelector('.mi-led-tempo').textContent = tres(segundos); }, 1000);
  }
  function botao(i) { return grade.children[i]; }
  function placar() {
    const marcas = casas.filter(x => x.marca).length;
    raiz.querySelector('.mi-resta').textContent = MINAS - marcas;
    raiz.querySelector('.mi-led-resta').textContent = tres(MINAS - marcas);
    raiz.querySelector('.mi-livres').textContent = N * N - MINAS - abertas;
  }
  function abre(i) {
    const x = casas[i]; if (x.aberta || x.marca) return;
    x.aberta = true; abertas++;
    const b = botao(i); b.classList.add('aberta');
    if (x.n) { b.textContent = x.n; b.dataset.n = x.n; b.setAttribute('aria-label', x.n + ' spoilers em volta'); }
    else { b.setAttribute('aria-label', 'nenhum spoiler em volta'); vizinhos(i).forEach(abre); }
  }
  function marca(i) {
    const x = casas[i]; if (x.aberta || acabou) return;
    x.marca = !x.marca; const b = botao(i);
    PG.som('marca'); b.innerHTML = x.marca ? MARCA : ''; b.setAttribute('aria-label', x.marca ? 'casa marcada' : 'casa fechada');
    placar();
  }
  function clica(i) {
    if (acabou) { if (casas[i].mina > -1) mostraAviso(i); return; }
    if (modoMarca) { marca(i); return; }
    if (casas[i].marca || casas[i].aberta) return;
    if (!comecou) planta(i);
    if (casas[i].mina > -1) { explode(i); return; }
    abre(i); placar();
    if (abertas === N * N - MINAS) ganha(); else PG.som('clique');
  }
  function explode(i) {
    acabou = true; grade.classList.add('perdeu'); para(); rosto('chocado'); PG.som('bomba');
    casas.forEach((x, j) => {
      if (x.mina < 0) return;
      const b = botao(j), s = SPOILERS[x.mina];
      b.className = 'mi-cel mina'; b.innerHTML = '<img src="' + s.capa + '" alt="">'; b.setAttribute('aria-label', 'spoiler de ' + s.livro);
    });
    botao(i).classList.add('pisou');
    status.textContent = 'Fim de jogo. Clique nas capas para ver os outros spoilers, se tiver coragem.';
    mostraAviso(i);
  }
  function ganha() {
    acabou = true; para(); rosto('ganhou'); PG.som('vitoria');
    casas.forEach((x, j) => { if (x.mina > -1 && !x.marca) { x.marca = true; botao(j).innerHTML = MARCA; } });
    placar();
    status.textContent = 'Passou pelo campo inteiro sem nenhum spoiler. Pode ler todos os livros em paz.';
  }
  function mostraAviso(i) {
    atualMina = i;
    const s = SPOILERS[casas[i].mina];
    aviso.querySelector('.mi-aviso__capa').src = s.capa;
    aviso.querySelector('.mi-aviso__livro').textContent = s.livro;
    aviso.querySelector('.mi-aviso__aut').textContent = s.autor;
    const t = aviso.querySelector('.mi-aviso__texto'); t.hidden = true; t.innerHTML = '';
    aviso.querySelector('.mi-ler').hidden = false;
    aviso.querySelector('.mi-poupa').textContent = 'Não, me poupa';
    aviso.showModal();
  }
  function le() {
    const s = SPOILERS[casas[atualMina].mina], t = aviso.querySelector('.mi-aviso__texto');
    t.innerHTML = '';
    const p = document.createElement('p');
    if (s.spoiler) p.textContent = s.spoiler; else p.innerHTML = '<span class="pg-vazio">spoiler a escrever</span>';
    t.appendChild(p);
    if (s.comentario) { const c = document.createElement('p'); c.className = 'mi-com'; c.textContent = s.comentario; t.appendChild(c); }
    t.hidden = false;
    botao(atualMina).classList.add('lida');
    aviso.querySelector('.mi-ler').hidden = true;
    aviso.querySelector('.mi-poupa').textContent = 'Fechar';
  }
  PG.jogos.minado = {
    iniciar(el) {
      raiz = el; grade = el.querySelector('.mi-grade'); status = el.querySelector('.pg-status');
      aviso = document.querySelector('.mi-aviso');
      aviso.querySelector('.mi-ler').addEventListener('click', le);
      aviso.querySelector('.mi-poupa').addEventListener('click', () => aviso.close());
      aviso.addEventListener('click', e => { if (e.target === aviso) aviso.close(); });
      const modo = el.querySelector('.mi-modo');
      modo.addEventListener('click', () => { modoMarca = !modoMarca; modo.setAttribute('aria-pressed', modoMarca); modo.lastChild.textContent = modoMarca ? 'Marcador ligado' : 'Modo marcador'; });
      el.querySelector('[data-mi="limpar"]').addEventListener('click', monta);
      cara = el.querySelector('.mi-cara'); cara.addEventListener('click', monta);
      // a carinha prende a respiração enquanto o dedo está numa casa
      grade.addEventListener('pointerdown', e => { if (!acabou && !modoMarca && e.button === 0 && e.target.closest('.mi-cel:not(.aberta)')) rosto('medo'); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => grade.addEventListener(t, () => { if (!acabou) rosto('normal'); }));
      let segura = null, segurou = false;
      grade.addEventListener('click', e => { const b = e.target.closest('.mi-cel'); if (!b) return; if (segurou) { segurou = false; return; } clica(+b.dataset.i); });
      grade.addEventListener('contextmenu', e => { const b = e.target.closest('.mi-cel'); if (!b) return; e.preventDefault(); if (!segurou) marca(+b.dataset.i); });
      grade.addEventListener('pointerdown', e => {
        const b = e.target.closest('.mi-cel'); if (!b || e.pointerType === 'mouse') return;
        segurou = false; segura = setTimeout(() => { segurou = true; marca(+b.dataset.i); if (navigator.vibrate) navigator.vibrate(20); }, 420);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => grade.addEventListener(t, () => clearTimeout(segura)));
      monta();
    }
  };
})();
