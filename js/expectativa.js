/* Expectativa vs. realidade — lista riscada + post-its */
(function(){
/* =====================================================================
   DADOS E AJUSTES — é só mexer aqui
   ===================================================================== */

/* A lista que eu fiz em janeiro.
   PROVISÓRIO: falta a lista real de janeiro (Mateus vai mandar). lido: true = estava na lista e eu li (sai riscado).
   ATENÇÃO: protótipo. Quais 11 livros estavam na lista é um palpite, e os 24 não lidos
   são nomes de exemplo. Troque pela sua lista real. Os números do título se ajustam sozinhos. */
const PLANEJADOS = [
  { titulo: 'Cem Anos de Solidão' },
  { titulo: 'Duna', lido: true },
  { titulo: 'Grande Sertão: Veredas' },
  { titulo: 'Ensaio sobre a Cegueira' },
  { titulo: 'O Conto da Aia', lido: true },
  { titulo: 'Torto Arado' },
  { titulo: 'Orgulho e Preconceito' },
  { titulo: 'Sapiens', lido: true },
  { titulo: 'Crime e Castigo' },
  { titulo: 'Rápido e Devagar' },
  { titulo: 'Capitães da Areia', lido: true },
  { titulo: 'O Mestre e Margarida' },
  { titulo: 'Memórias Póstumas de Brás Cubas' },
  { titulo: 'Diário do Subsolo', lido: true },
  { titulo: 'Hábitos Atômicos' },
  { titulo: 'Mero Cristianismo' },
  { titulo: 'A Hora da Estrela' },
  { titulo: 'Drácula', lido: true },
  { titulo: '1984' },
  { titulo: 'Os Irmãos Karamázov' },
  { titulo: 'E Não Sobrou Nenhum', lido: true },
  { titulo: 'Frankenstein' },
  { titulo: 'O Peso da Glória' },
  { titulo: 'As Intermitências da Morte', lido: true },
  { titulo: 'Admirável Mundo Novo' },
  { titulo: 'O Iluminado' },
  { titulo: 'Sociedade do Cansaço', lido: true },
  { titulo: 'Fahrenheit 451' },
  { titulo: 'Homo Deus' },
  { titulo: 'A Estrada', lido: true },
  { titulo: 'O Sol é Para Todos' },
  { titulo: 'Middlemarch' },
  { titulo: 'Blade Runner', lido: true },
  { titulo: 'A Revolução dos Bichos' },
  { titulo: 'Guerra e Paz' }
];

/* Os livros que eu li sem ter planejado: viram post-its.
   (Da planilha leituras_2026_categorias_novas.xlsx: os 33 lidos menos os 11 riscados acima.) */
const FORA_DA_LISTA = [
  'Dieta da Poesia', 'A Arte e a Bíblia', 'A Desumanização', 'A Lâmina Mais Cortante',
  'Conversas sobre Política', 'Storytelling com Dados', 'O Animal Social', 'Um Sopro de Vida',
  'O Deus Pródigo', 'E Eu Não Sou uma Mulher?', 'A Cor que Caiu do Espaço', 'O Nariz',
  'Fausto', 'Vamos Comprar um Poeta', 'A Coragem de Envelhecer', 'Eu que Nunca Conheci os Homens',
  'A Arte da Guerra', 'Até que Nada Mais Importe', 'Guia Prático do Eneagrama',
  'O Deus que Destrói Sonhos', 'Em Guarda', 'A Cabeça do Santo'
];

const AJUSTES = {
  CORES_POSTIT: ['#C6F432', '#C6F432', '#CBA6F7'], // sorteadas nessa proporção (2 lima : 1 lilás)
  GIRO_MAX: 7,          // inclinação máxima dos post-its, em graus
  SEMENTE: 7,           // troque o número para sortear outra arrumação
  RISCO_MS: 380,        // intervalo entre um risco e outro
  POSTIT_MS: 140,       // intervalo entre um post-it e outro
  PAUSA_MS: 700         // respiro entre o último risco e o primeiro post-it
};

{
  const raiz=document.getElementById('expectativa'); if(!raiz) return;
  const $ = s => raiz.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const lidos = PLANEJADOS.filter(l => l.lido).length;



  $('#lista').innerHTML = PLANEJADOS.map((l, i) =>
    `<li data-lido="${l.lido ? 1 : 0}"><span class="n">${String(i + 1).padStart(2, '0')}</span>` +
    `<span class="caixa" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M4 10.5l4 4 8-9"/></svg></span>` +
    `<span class="t">${esc(l.titulo)}</span>${l.lido ? '<span class="sr"> (lido)</span>' : ''}</li>`
  ).join('');

  // sorteio com semente, para a arrumação ser sempre a mesma
  let semente = AJUSTES.SEMENTE * 9301 + 49297;
  const rand = () => (semente = (semente * 9301 + 49297) % 233280) / 233280;
  const giros = FORA_DA_LISTA.map(() => (rand() * 2 - 1) * AJUSTES.GIRO_MAX);
  const cores = FORA_DA_LISTA.map(() => AJUSTES.CORES_POSTIT[Math.floor(rand() * AJUSTES.CORES_POSTIT.length)]);
  const jit = FORA_DA_LISTA.map(() => [rand(), rand()]);
  const ordemCelulas = Array.from({ length: 64 }, (_, i) => [i, rand()]).sort((a, b) => a[1] - b[1]).map(a => a[0]);

  const camada = $('#postits');
  camada.innerHTML = FORA_DA_LISTA.map((t, i) =>
    `<button type="button" class="postit" style="--r:${giros[i].toFixed(2)}deg;background:${cores[i]}"><span>${esc(t)}</span></button>`
  ).join('');
  const postits = [...camada.children];
  const itens = [...raiz.querySelectorAll('#lista li[data-lido="1"]')];

  // posiciona os post-its numa grade com folga, espalhados pela folha e passando das bordas
  function posicionar() {
    const W = camada.clientWidth, H = camada.clientHeight;
    const s = W < 520 ? 84 : W < 760 ? 100 : 120;
    const n = postits.length;
    let cols = Math.max(3, Math.round(Math.sqrt(n * W / H)));
    let rows = Math.ceil(n / cols);
    while (cols * rows < n) rows++;
    const cw = W / cols, ch = H / rows;
    const usadas = ordemCelulas.filter(c => c < cols * rows).slice(0, n).sort((a, b) => a - b);
    postits.forEach((p, i) => {
      const c = usadas[i], cx = c % cols, cy = Math.floor(c / cols);
      const fx = Math.max(0, cw - s), fy = Math.max(0, ch - s);
      let x = cx * cw + fx * jit[i][0], y = cy * ch + fy * jit[i][1];
      x = Math.min(Math.max(x, -6), W - s + 6);
      y = Math.min(Math.max(y, -6), H - s + 6);
      p.style.setProperty('--s', s + 'px');
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      ajustarTexto(p, s);
    });
  }

  // diminui a letra até o título caber sem quebrar palavra
  function ajustarTexto(p, s) {
    const span = p.firstChild;
    let f = s >= 120 ? 15 : s >= 100 ? 13 : 11;
    p.style.fontSize = f + 'px';
    p.style.fontStretch = '';
    const estoura = () => span.scrollWidth > span.clientWidth + 1 || span.offsetHeight > s * .8;
    while (f > 8.5 && estoura()) { f -= .5; p.style.fontSize = f + 'px'; }
    if (estoura()) { // palavra comprida demais: estreita a letra antes de diminuir mais
      p.style.fontStretch = '100%'; f = s >= 100 ? 12 : 10.5; p.style.fontSize = f + 'px';
      while (f > 7.5 && estoura()) { f -= .5; p.style.fontSize = f + 'px'; }
    }
  }

  const ro = new ResizeObserver(posicionar);
  ro.observe(camada);
  document.fonts && document.fonts.ready.then(posicionar);

  // animação: risca um a um, respira, e os post-its entram
  let timers = [];
  const limpar = () => { timers.forEach(clearTimeout); timers = []; };
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function tocar() {
    limpar();
    itens.forEach(li => li.classList.remove('feito'));
    postits.forEach(p => p.classList.remove('dentro', 'reto'));
    if (calmo) {
      itens.forEach(li => li.classList.add('feito'));
      postits.forEach(p => p.classList.add('dentro'));
      return;
    }
    let t = 500;
    itens.forEach(li => { timers.push(setTimeout(() => li.classList.add('feito'), t)); t += AJUSTES.RISCO_MS; });
    t += AJUSTES.PAUSA_MS;
    postits.forEach(p => { timers.push(setTimeout(() => p.classList.add('dentro'), t)); t += AJUSTES.POSTIT_MS; });
  }

  const io = new IntersectionObserver(es => {
    if (es.some(e => e.isIntersecting)) { io.disconnect(); tocar(); }
  }, { threshold: .3 });
  io.observe($('#quadro'));

  $('#b-rever').addEventListener('click', () => {
    $('#quadro').classList.remove('escondidos');
    $('#b-tirar').setAttribute('aria-pressed', 'false');
    $('#b-tirar').textContent = 'Tirar os post-its';
    tocar();
  });
  $('#b-tirar').addEventListener('click', e => {
    const fora = $('#quadro').classList.toggle('escondidos');
    e.currentTarget.setAttribute('aria-pressed', String(fora));
    e.currentTarget.textContent = fora ? 'Devolver os post-its' : 'Tirar os post-its';
  });
  camada.addEventListener('click', e => {
    const p = e.target.closest('.postit');
    if (!p) return;
    const estava = p.classList.contains('reto');
    postits.forEach(x => x.classList.remove('reto'));
    if (!estava) p.classList.add('reto');
  });
}

})();
