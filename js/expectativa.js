/* Expectativa vs. realidade — dois círculos: o que planejei e o que li */
(function(){
/* =====================================================================
   DADOS E AJUSTES — é só mexer aqui
   ===================================================================== */

/* A minha lista de livros planejados para o ano.
   lido: true = estava na lista e eu li.
   Os números se ajustam sozinhos. */
const PLANEJADOS = [
  // os 26 que ficaram para depois
  { titulo: "Inteligência Humilhada", autor: "Jonas Madureira" },
  { titulo: "O Príncipe", autor: "Nicolau Maquiavel" },
  { titulo: "Jane Eyre", autor: "Charlotte Brontë" },
  { titulo: "O Jesus que as Mulheres Viram", autor: "Rebecca McLaughlin" },
  { titulo: "O que Há de Errado com o Mundo", autor: "G. K. Chesterton" },
  { titulo: "Confissões", autor: "Santo Agostinho" },
  { titulo: "Depois da Virtude", autor: "Alasdair MacIntyre" },
  { titulo: "A Origem: Quatro Visões Cristãs sobre Criação, Evolução e Design Inteligente", autor: "Ken Ham, Hugh Ross, Deborah B. Haarsma e Stephen C. Meyer" },
  { titulo: "Uma Breve História do Tempo", autor: "Stephen Hawking" },
  { titulo: "O Capital no Século XXI", autor: "Thomas Piketty" },
  { titulo: "A Lei", autor: "Frédéric Bastiat" },
  { titulo: "Um, Nenhum e Cem Mil", autor: "Luigi Pirandello" },
  { titulo: "Modernidade Líquida", autor: "Zygmunt Bauman" },
  { titulo: "A Revolução da Glicose", autor: "Jessie Inchauspé" },
  { titulo: "O Evangelho Maltrapilho", autor: "Brennan Manning" },
  { titulo: "O Hobbit", autor: "J. R. R. Tolkien" },
  { titulo: "Prisioneiros da Geografia", autor: "Tim Marshall" },
  { titulo: "O Caminho da Servidão", autor: "Friedrich Hayek" },
  { titulo: "Validação", autor: "Caroline Fleck" },
  { titulo: "A Riqueza das Nações", autor: "Adam Smith" },
  { titulo: "O Fim dos Empregos", autor: "Jeremy Rifkin" },
  { titulo: "O Universo numa Casca de Noz", autor: "Stephen Hawking" },
  { titulo: "Economia: Modo de Usar", autor: "Ha-Joon Chang" },
  { titulo: "Uma Breve História de Quase Tudo", autor: "Bill Bryson" },
  { titulo: "A Natureza do Bem", autor: "Santo Agostinho" },
  { titulo: "Formação Econômica do Brasil", autor: "Celso Furtado" },
  // os 12 que estavam na lista e eu li
  { titulo: "Conversas sobre Política", autor: "Rubem Alves", lido: true },
  { titulo: "Diário do Subsolo", autor: "Fiódor Dostoiévski", lido: true },
  { titulo: "Sapiens", autor: "Yuval Noah Harari", lido: true },
  { titulo: "As Intermitências da Morte", autor: "José Saramago", lido: true },
  { titulo: "Sociedade do Cansaço", autor: "Byung-Chul Han", lido: true },
  { titulo: "Duna", autor: "Frank Herbert", lido: true },
  { titulo: "O Conto da Aia", autor: "Margaret Atwood", lido: true },
  { titulo: "O Animal Social", autor: "Elliot Aronson", lido: true },
  { titulo: "O Deus Pródigo", autor: "Timothy Keller", lido: true },
  { titulo: "Um Sopro de Vida", autor: "Clarice Lispector", lido: true },
  { titulo: "E Não Sobrou Nenhum", autor: "Agatha Christie", lido: true },
  { titulo: "Em Guarda", autor: "William Lane Craig", lido: true }
];

/* Os livros que eu li sem ter planejado: viram post-its.
   (Os 33 lidos menos os 12 que estavam na lista acima.) */
const FORA_DA_LISTA = [
  'A Cabeça do Santo',
  'Guia Prático do Eneagrama',
  'O Deus que Destrói Sonhos',
  'A Arte da Guerra',
  'Até que Nada Mais Importe',
  'Capitães da Areia',
  'Fausto',
  'Vamos Comprar um Poeta',
  'A Coragem de Envelhecer',
  'Eu que Nunca Conheci os Homens',
  'E Eu Não Sou uma Mulher?',
  'A Cor que Caiu do Espaço',
  'Blade Runner',
  'O Nariz',
  'Storytelling com Dados',
  'Drácula',
  'A Lâmina Mais Cortante',
  'A Arte e a Bíblia',
  'A Estrada',
  'A Desumanização',
  'Dieta da Poesia'
];

const AJUSTES = {
  GIRO_MAX: 9,          // inclinação máxima dos post-its, em graus
  SEMENTE: 7,           // troque o número para sortear outra arrumação
  POSTIT_MS: 55         // intervalo entre um post-it e outro
};

{
  const raiz = document.getElementById('expectativa'); if (!raiz) return;
  const venn = raiz.querySelector('#venn'); if (!venn) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const DEPOIS = PLANEJADOS.filter(l => !l.lido).map(l => l.titulo);
  const LIDOS = PLANEJADOS.filter(l => l.lido).length;
  raiz.querySelector('#v-n-a').textContent = DEPOIS.length;
  raiz.querySelector('#v-n-meio').textContent = LIDOS;
  raiz.querySelector('#v-n-b').textContent = FORA_DA_LISTA.length;

  // duas arrumações, em unidades de uma caixa de 1000 de largura
  const LAYOUT = {
    web: { W: 1000, H: 588, r: 294, a: [294, 294], b: [706, 294], s: 26, dist: 46,
           texto: [[200, 212, 130, 72], [800, 212, 130, 72]] },          // [cx, cy, meia largura, meia altura]
    cel: { W: 1000, H: 1400, r: 420, a: [500, 420], b: [500, 980], s: 54, dist: 92,
           texto: [[500, 182, 170, 100], [500, 1218, 170, 100]] }
  };

  const svg = venn.querySelector('.venn-svg');
  const camada = venn.querySelector('#v-pis');
  const dica = venn.querySelector('#v-dica');
  const itens = [
    ...DEPOIS.map(t => ({ t, tipo: 'depois', autor: (PLANEJADOS.find(l => l.titulo === t) || {}).autor })),
    ...FORA_DA_LISTA.map(t => ({ t, tipo: 'sem' }))
  ];
  camada.innerHTML = itens.map(it =>
    `<button type="button" class="v-pi ${it.tipo}" aria-label="${esc(it.t)}, ${it.tipo === 'depois' ? 'ficou para depois' : 'entrou sem convite'}"></button>`).join('');
  const bts = [...camada.children];

  function sorteia(L) {
    let sem = AJUSTES.SEMENTE * 9301 + 49297;
    const rand = () => (sem = (sem * 9301 + 49297) % 233280) / 233280;
    const d2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
    const pontos = [];
    const lado = (dono, outro, caixa, n) => {
      const res = []; let dist = L.dist, tent = 0;
      while (res.length < n) {
        if (++tent > 4000) { dist *= .9; tent = 0; }
        const p = [dono[0] + (rand() * 2 - 1) * L.r, dono[1] + (rand() * 2 - 1) * L.r];
        if (d2(p, dono) > (L.r - L.s * 1.1) ** 2) continue;               // dentro do próprio círculo
        if (d2(p, outro) < (L.r + L.s * .9) ** 2) continue;               // fora do outro
        if (Math.abs(p[0] - caixa[0]) < caixa[2] && Math.abs(p[1] - caixa[1]) < caixa[3]) continue; // longe do número
        if (res.some(q => d2(p, q) < dist * dist)) continue;
        res.push(p);
      }
      return res;
    };
    pontos.push(...lado(L.a, L.b, L.texto[0], DEPOIS.length), ...lado(L.b, L.a, L.texto[1], FORA_DA_LISTA.length));
    return pontos.map(p => [p, ((rand() * 2 - 1) * AJUSTES.GIRO_MAX).toFixed(1)]);
  }

  let atual = '', fixo = null;
  function desenha() {
    const k = matchMedia('(max-width:700px)').matches ? 'cel' : 'web';
    if (k === atual) return; atual = k;
    const L = LAYOUT[k];
    // mede onde os números ficaram de fato, para os post-its não caírem em cima deles
    const vr = venn.getBoundingClientRect();
    if (vr.width > 0) ['.v-num-a', '.v-num-b'].forEach((sel, i) => {
      const r = venn.querySelector(sel).getBoundingClientRect(), u = L.W / vr.width, pad = L.s * .9;
      L.texto[i] = [((r.left + r.right) / 2 - vr.left) * u, ((r.top + r.bottom) / 2 - vr.top) * u,
                    r.width / 2 * u + pad, r.height / 2 * u + pad];
    });
    svg.setAttribute('viewBox', `0 0 ${L.W} ${L.H}`);
    const len = (2 * Math.PI * L.r).toFixed(0);
    svg.innerHTML =
      `<defs><clipPath id="exp-cl"><circle cx="${L.a[0]}" cy="${L.a[1]}" r="${L.r}"/></clipPath></defs>` +
      `<circle class="lente" cx="${L.b[0]}" cy="${L.b[1]}" r="${L.r}" clip-path="url(#exp-cl)"/>` +
      `<circle class="c a" style="--len:${len}" cx="${L.a[0]}" cy="${L.a[1]}" r="${L.r}" pathLength="${len}"/>` +
      `<circle class="c b" style="--len:${len}" cx="${L.b[0]}" cy="${L.b[1]}" r="${L.r}" pathLength="${len}"/>`;
    sorteia(L).forEach(([p, r], i) => {
      const b = bts[i];
      b.style.left = (p[0] / L.W * 100) + '%';
      b.style.top = (p[1] / L.H * 100) + '%';
      b.style.setProperty('--r', r + 'deg');
      b.style.setProperty('--s', 'calc(' + (L.s / L.W * 100).toFixed(2) + 'cqw)');
    });
    esconde();
  }
  venn.style.containerType = 'inline-size';
  desenha();
  document.fonts && document.fonts.ready.then(() => { atual = ''; desenha(); });
  matchMedia('(max-width:700px)').addEventListener('change', desenha);

  // nome do livro ao passar o mouse, focar ou tocar
  function mostra(b) {
    const it = itens[bts.indexOf(b)];
    dica.innerHTML = esc(it.t) + (it.autor ? '<em>' + esc(it.autor) + '</em>' : '') + '<small>' + (it.tipo === 'depois' ? 'Ficou para depois' : 'Entrou sem convite') + '</small>';
    dica.className = 'v-dica ' + it.tipo;
    dica.style.left = b.style.left; dica.style.top = b.style.top;
    dica.hidden = false;
    // não deixa o balão sair pelas bordas
    const vr = venn.getBoundingClientRect(), w = dica.offsetWidth, x = parseFloat(b.style.left) / 100 * vr.width;
    dica.style.left = Math.min(Math.max(x, w / 2 + 2), vr.width - w / 2 - 2) + 'px';
    bts.forEach(x => x.classList.toggle('sel', x === b));
  }
  function esconde() { dica.hidden = true; bts.forEach(x => x.classList.remove('sel')); fixo = null; }
  camada.addEventListener('mouseover', e => { const b = e.target.closest('.v-pi'); if (b) mostra(b); });
  camada.addEventListener('mouseout', e => { if (!fixo && e.target.closest('.v-pi')) esconde(); else if (fixo) mostra(fixo); });
  camada.addEventListener('focusin', e => { const b = e.target.closest('.v-pi'); if (b) mostra(b); });
  camada.addEventListener('focusout', () => { if (!fixo) esconde(); });
  camada.addEventListener('click', e => {
    const b = e.target.closest('.v-pi'); if (!b) return;
    if (fixo === b) { esconde(); return; }
    fixo = b; mostra(b);
  });
  document.addEventListener('click', e => { if (fixo && !e.target.closest('#v-pis')) esconde(); });

  // entrada: os círculos se desenham, depois os post-its caem um a um
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver(es => {
    if (!es.some(e => e.isIntersecting)) return;
    io.disconnect();
    venn.classList.add('on');
    if (calmo) { bts.forEach(b => b.classList.add('dentro')); return; }
    const ordem = bts.map((b, i) => [b, Math.sin(i * 12.9898) * 43758.5453 % 1]).sort((x, y) => x[1] - y[1]).map(x => x[0]);
    ordem.forEach((b, i) => setTimeout(() => b.classList.add('dentro'), 1500 + i * AJUSTES.POSTIT_MS));
  }, { threshold: .3 });
  io.observe(venn);
}

})();