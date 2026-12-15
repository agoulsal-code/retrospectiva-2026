/* Roleta de indicação: a pessoa escolhe até 3 temas, gira o disco e recebe um livro */
(function(){
/* =====================================================================
   DADOS — é só mexer aqui
   Entram os livros com 4 estrelas ou mais. "porque" é a frase de por que eu recomendo;
   enquanto estiver vazio, aparece um texto provisório.
   ===================================================================== */
// os filtros da roleta, nesta ordem: gêneros (campo "genero") e sensações (campo "temas", 1 a 3 por livro)
const GENEROS = ['Ficção', 'Distopia e sci-fi', 'Terror e mistério', 'Comportamento', 'Sociedade', 'Fé cristã'];
const SENSACOES = ['Leitura leve', 'Com o Google aberto', 'Fica na cabeça', 'Aperta o peito', 'Pra rir sozinho', 'Fé que pensa', 'Não ficção'];
const TEMAS = [...GENEROS, ...SENSACOES];
const marcas = l => [l.genero, ...l.temas];
const LIVROS = [
  {"titulo": "E Não Sobrou Nenhum", "autor": "Agatha Christie", "nota": 4.0, "capa": "imagens/capa-08.jpg", "porque": "", "temas": ["Leitura leve", "Fica na cabeça"], "genero": "Terror e mistério"},
  {"titulo": "A Cabeça do Santo", "autor": "Socorro Acioli", "nota": 4.5, "capa": "imagens/capa-09.webp", "porque": "Realismo mágico prazeroso, com um final que pareceu solto.", "temas": ["Leitura leve", "Pra rir sozinho"], "genero": "Ficção"},
  {"titulo": "Diário do Subsolo", "autor": "Fiódor Dostoiévski", "nota": 4.0, "capa": "imagens/capa-diario-do-subsolo.jpg", "porque": "Começou difícil e acabou num retrato brilhante das contradições humanas.", "temas": ["Com o Google aberto", "Fica na cabeça"], "genero": "Ficção"},
  {"titulo": "Em Guarda", "autor": "William Lane Craig", "nota": 5.0, "capa": "imagens/capa-07.jpg", "porque": "Cinco estrelas, mas denso: quero reler para absorver melhor.", "temas": ["Fé que pensa", "Com o Google aberto", "Não ficção"], "genero": "Fé cristã"},
  {"titulo": "O Conto da Aia", "autor": "Margaret Atwood", "nota": 4.5, "capa": "imagens/capa-o-conto-da-aia.jpg", "porque": "", "temas": ["Fica na cabeça", "Aperta o peito"], "genero": "Distopia e sci-fi"},
  {"titulo": "Duna", "autor": "Frank Herbert", "nota": 4.5, "capa": "imagens/capa-duna.jpg", "porque": "", "temas": ["Com o Google aberto"], "genero": "Distopia e sci-fi"},
  {"titulo": "As Intermitências da Morte", "autor": "José Saramago", "nota": 4.5, "capa": "imagens/capa-as-intermitencias-da-morte.jpg", "porque": "", "temas": ["Fica na cabeça", "Pra rir sozinho"], "genero": "Ficção"},
  {"titulo": "Guia Prático do Eneagrama", "autor": "Beatrice Chestnut e Urânio Paes", "nota": 4.5, "capa": "imagens/capa-guia-pratico-do-eneagrama.jpg", "porque": "", "temas": ["Não ficção", "Leitura leve"], "genero": "Comportamento"},
  {"titulo": "O Deus que Destrói Sonhos", "autor": "Rodrigo Bibo", "nota": 4.5, "capa": "imagens/capa-o-deus-que-destroi-sonhos.jpg", "porque": "", "temas": ["Fé que pensa", "Não ficção"], "genero": "Fé cristã"},
  {"titulo": "Sapiens", "autor": "Yuval Noah Harari", "nota": 4.5, "capa": "imagens/capa-sapiens.jpg", "porque": "", "temas": ["Não ficção", "Fica na cabeça"], "genero": "Sociedade"},
  {"titulo": "A Arte da Guerra", "autor": "Sun Tzu", "nota": 4.0, "capa": "imagens/capa-a-arte-da-guerra.jpg", "porque": "", "temas": ["Não ficção", "Leitura leve"], "genero": "Comportamento"},
  {"titulo": "Até que Nada Mais Importe", "autor": "Luciano Subirá", "nota": 4.0, "capa": "imagens/capa-ate-que-nada-mais-importe.jpg", "porque": "", "temas": ["Fé que pensa", "Não ficção"], "genero": "Fé cristã"},
  {"titulo": "Vamos Comprar um Poeta", "autor": "Afonso Cruz", "nota": 5.0, "capa": "imagens/capa-vamos-comprar-um-poeta.jpg", "porque": "", "temas": ["Leitura leve", "Pra rir sozinho", "Fica na cabeça"], "genero": "Distopia e sci-fi"},
  {"titulo": "A Coragem de Envelhecer", "autor": "Becca Levy", "nota": 4.0, "capa": "imagens/capa-a-coragem-de-envelhecer.jpg", "porque": "", "temas": ["Não ficção"], "genero": "Comportamento"},
  {"titulo": "Eu que Nunca Conheci os Homens", "autor": "Jacqueline Harpman", "nota": 4.5, "capa": "imagens/capa-06.jpg", "porque": "Solidão, ausência de respostas e um futuro que talvez não exista.", "temas": ["Aperta o peito", "Fica na cabeça"], "genero": "Distopia e sci-fi"},
  {"titulo": "O Deus Pródigo", "autor": "Timothy Keller", "nota": 5.0, "capa": "imagens/capa-05.jpg", "porque": "", "temas": ["Fé que pensa", "Não ficção"], "genero": "Fé cristã"},
  {"titulo": "E Eu Não Sou uma Mulher?", "autor": "Sojourner Truth", "nota": 4.0, "capa": "imagens/capa-e-eu-nao-sou-uma-mulher.jpg", "porque": "", "temas": ["Não ficção", "Leitura leve"], "genero": "Sociedade"},
  {"titulo": "A Cor que Caiu do Espaço", "autor": "H. P. Lovecraft", "nota": 4.0, "capa": "imagens/capa-a-cor-que-caiu-do-espaco.jpg", "porque": "", "temas": ["Fica na cabeça"], "genero": "Terror e mistério"},
  {"titulo": "Blade Runner", "autor": "Philip K. Dick", "nota": 4.0, "capa": "imagens/capa-blade-runner.jpg", "porque": "", "temas": ["Com o Google aberto", "Fica na cabeça"], "genero": "Distopia e sci-fi"},
  {"titulo": "Storytelling com Dados", "autor": "Cole Nussbaumer Knaflic", "nota": 5.0, "capa": "imagens/capa-02.webp", "porque": "", "temas": ["Não ficção"], "genero": "Comportamento"},
  {"titulo": "O Animal Social", "autor": "Elliot Aronson e Joshua Aronson", "nota": 5.0, "capa": "imagens/capa-03.jpg", "porque": "", "temas": ["Não ficção", "Fica na cabeça"], "genero": "Comportamento"},
  {"titulo": "Drácula", "autor": "Bram Stoker", "nota": 4.0, "capa": "imagens/capa-dracula.jpg", "porque": "", "temas": ["Fica na cabeça"], "genero": "Terror e mistério"},
  {"titulo": "Conversas sobre Política", "autor": "Rubem Alves", "nota": 4.0, "capa": "imagens/capa-conversas-sobre-politica.jpg", "porque": "", "temas": ["Não ficção", "Leitura leve"], "genero": "Sociedade"},
  {"titulo": "A Arte e a Bíblia", "autor": "Francis A. Schaeffer", "nota": 4.5, "capa": "imagens/capa-a-arte-e-a-biblia.jpg", "porque": "", "temas": ["Fé que pensa", "Não ficção"], "genero": "Fé cristã"},
  {"titulo": "A Estrada", "autor": "Cormac McCarthy", "nota": 4.5, "capa": "imagens/capa-01.webp", "porque": "Leitura lenta para aproveitar a relação entre pai e filho em meio à catástrofe.", "temas": ["Aperta o peito"], "genero": "Distopia e sci-fi"},
  {"titulo": "A Desumanização", "autor": "Valter Hugo Mãe", "nota": 4.0, "capa": "imagens/capa-a-desumanizacao-brasil.jpg", "porque": "", "temas": ["Aperta o peito", "Fica na cabeça"], "genero": "Ficção"}
];
// selos de reação: cada livro aparece em no máximo um selo. "img" usa a arte do selo; sem "img", o selo é desenhado em CSS (provisório)
const SELOS = [
  {txt: 'Achei muito intelectual', img: 'imagens/selo-rato.webp', livros: ['Diário do Subsolo', 'Em Guarda', 'Sapiens']},
  {txt: 'Não entendi nada, mas amei', bg: '#CBA6F7', fg: '#171719', livros: ['Duna', 'Blade Runner']},
  {txt: 'Odiei amar', bg: '#D4112E', fg: '#F2F2F0', livros: ['O Conto da Aia', 'Drácula']},
  {txt: 'Fiquei encarando a parede', bg: '#1A2FA0', fg: '#C6F432', livros: ['A Estrada', 'Eu que Nunca Conheci os Homens', 'A Desumanização']},
  {txt: 'Precisei de outro café', bg: '#3A1C12', fg: '#F26122', livros: ['Storytelling com Dados', 'O Animal Social']},
  {txt: 'Quero ser amiga desse personagem', bg: '#C6F432', fg: '#171719', livros: ['A Cabeça do Santo', 'Vamos Comprar um Poeta']}
];
const AJUSTES = { MAX_TEMAS: 3, MIN_CAPAS: 8, VOLTAS: 5, GIRO_MS: 4400, INCLINACAO: 16 };

const raiz = document.getElementById('roleta'); if (!raiz) return;
const $ = s => raiz.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const embaralha = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const seloDe = l => SELOS.find(x => x.livros.includes(l.titulo));
const livroPor = t => LIVROS.find(l => l.titulo === t);
const seloHTML = (x, cls = '') => x.img
  ? `<span class="rl-selo ${cls}"><img src="${x.img}" alt="Selo: ${esc(x.txt)}"></span>`
  : `<span class="rl-selo ${cls}" role="img" aria-label="Selo: ${esc(x.txt)}"><span class="rl-selo-css" style="--bg:${x.bg};--fg:${x.fg}">${esc(x.txt)}</span></span>`;
const estrelas = n => '★'.repeat(Math.floor(n)) + (n % 1 ? '½' : '');
const escolhidos = new Set();

const chips = $('.rl-chips');
chips.innerHTML = TEMAS.map(t => `<button type="button" class="rl-chip" aria-pressed="false">${esc(t)}</button>`).join('');
chips.addEventListener('click', e => {
  const b = e.target.closest('.rl-chip'); if (!b) return;
  const t = b.textContent;
  escolhidos.has(t) ? escolhidos.delete(t) : escolhidos.add(t);
  b.setAttribute('aria-pressed', String(escolhidos.has(t)));
  chips.querySelectorAll('.rl-chip').forEach(c => c.disabled = escolhidos.size >= AJUSTES.MAX_TEMAS && !escolhidos.has(c.textContent));
  monta();
});

const disco = $('.rl-disco'), aneis = $('.rl-aneis'), btn = $('.rl-girar'), rec = $('.rl-rec');
let slots = [], giro = 0, girando = false;
function monta() {
  const base = embaralha(escolhidos.size ? LIVROS.filter(l => marcas(l).some(t => escolhidos.has(t))) : LIVROS);
  slots = [...base];
  while (slots.length < AJUSTES.MIN_CAPAS) slots.push(...embaralha(base));
  if (base.length < AJUSTES.MIN_CAPAS) slots = slots.slice(0, AJUSTES.MIN_CAPAS);
  const N = slots.length;
  aneis.innerHTML = slots.map((l, i) =>
    `<div class="rl-slot" style="--a:${i * 360 / N}deg;--tilt:${AJUSTES.INCLINACAO}deg;z-index:${i + 1}"><img src="${l.capa}" alt="" loading="lazy"></div>`).join('');
}
function mostra(l) {
  const sel = seloDe(l);
  rec.innerHTML = `<div class="rl-cartao"><img src="${l.capa}" alt="Capa de ${esc(l.titulo)}"><div><span class="rl-tema">${esc(marcas(l).join(' · '))}</span>` +
    `<h3>${esc(l.titulo)}</h3><p class="rl-autor">${esc(l.autor)}</p><p class="rl-est" aria-label="${l.nota} estrelas">${estrelas(l.nota)}</p>` +
    `<p class="rl-porque${l.porque ? '' : ' prov'}">${l.porque ? esc(l.porque) : 'Aqui entra o meu porquê, em uma ou duas frases. (provisório)'}</p></div>` +
    `<div class="rl-pe">` + (sel ? seloHTML(sel, 'rl-carimbo') : '') +
    `<button type="button" class="rl-adesivo">Quer mais livros pela vibe? <u>Clica aqui</u></button></div></div>`;
  const cartao = rec.firstChild;
  cartao.querySelector('.rl-adesivo').addEventListener('click', () => abreCartela(sel));
  requestAnimationFrame(() => requestAnimationFrame(() => {
    cartao.classList.add('on');
    const c = cartao.querySelector('.rl-carimbo');
    setTimeout(() => { if (c) c.classList.add('bate'); cartao.classList.add('colou'); }, 650);
  }));
}
btn.addEventListener('click', () => {
  if (girando) return; girando = true; btn.disabled = true;
  aneis.querySelectorAll('.ganhou').forEach(x => x.classList.remove('ganhou'));
  const N = slots.length, i = Math.floor(Math.random() * N), passo = 360 / N;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  giro = giro - ((giro % 360) + 360) % 360 + 360 * AJUSTES.VOLTAS - i * passo;
  disco.style.transform = `rotate(${giro}deg)`;
  setTimeout(() => {
    girando = false; btn.disabled = false; btn.querySelector('span').textContent = 'De novo';
    aneis.children[i].classList.add('ganhou'); mostra(slots[i]); raiz.dispatchEvent(new CustomEvent('roleta:resultado'));
    setTimeout(() => rec.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }), 300);
  }, calmo ? 50 : AJUSTES.GIRO_MS + 100);
});

/* cartela de selos: abre pelo adesivo do cartão */
const cartela = document.createElement('dialog');
cartela.className = 'rl-cartela';
cartela.setAttribute('aria-labelledby', 'rl-cartela-tit');
cartela.innerHTML = `<div class="rl-cartela-topo"><div><p class="rl-rot">Livros pela vibe</p><h3 id="rl-cartela-tit">A cartela de selos</h3></div><button type="button" class="rl-fecha" aria-label="Fechar">×</button></div>` +
  `<div class="rl-folha">${SELOS.map((x, i) => `<button type="button" class="rl-cel" data-i="${i}" aria-pressed="false">${seloHTML(x)}<span class="rl-conta">×${x.livros.length}</span></button>`).join('')}</div>` +
  `<div class="rl-livros" aria-live="polite"><p class="rl-vazio">Toque num selo para ver os livros dele.</p></div>`;
raiz.appendChild(cartela);
const folha = cartela.querySelector('.rl-folha'), lista = cartela.querySelector('.rl-livros');
function escolheSelo(i) {
  folha.querySelectorAll('.rl-cel').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
  folha.classList.add('tem');
  const x = SELOS[i];
  lista.innerHTML = `<p class="rl-sel-tit">${esc(x.txt)}</p><ul>${x.livros.map(livroPor).filter(Boolean).map((l, k) =>
    `<li style="animation-delay:${k * 70}ms"><img src="${l.capa}" alt=""><span><b>${esc(l.titulo)}</b>${esc(l.autor)}</span></li>`).join('')}</ul>`;
}
folha.addEventListener('click', e => { const b = e.target.closest('.rl-cel'); if (b) escolheSelo(+b.dataset.i); });
cartela.querySelector('.rl-fecha').addEventListener('click', () => cartela.close());
cartela.addEventListener('click', e => { if (e.target === cartela) cartela.close(); });
function abreCartela(sel) {
  if (typeof cartela.showModal === 'function') cartela.showModal(); else cartela.setAttribute('open', '');
  const i = SELOS.indexOf(sel);
  if (i >= 0) escolheSelo(i);
}
monta();
})();
