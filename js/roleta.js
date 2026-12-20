/* Roleta de indicação: a pessoa escolhe até 3 temas, gira o disco e recebe um livro */
(function(){
/* =====================================================================
   DADOS — é só mexer aqui
   Entram os livros com 3,5 estrelas ou mais. "porque" é a frase de por que eu recomendo;
   enquanto estiver vazio, aparece um texto provisório.
   ===================================================================== */
// os filtros da roleta, em duas perguntas: "sobre o quê" e "que clima" (campo "temas" de cada livro).
// A roleta sorteia entre os livros com pelo menos um dos temas escolhidos; o cartão diz quantos bateram.
// Livros sem "porque" ficam fora do sorteio. O campo "genero" guarda o grupo do gráfico de gêneros, mas não vira filtro.
const SOBRE = ["Fé cristã", "Distopia e ficção científica", "Mistério e terror", "Sociedade e história", "Comportamento e autoconhecimento", "Pra usar na vida e no trabalho", "Clássicos", "Histórias humanas"];
const CLIMA = ["Pra rir", "Pra chorar", "Com tensão", "Leve ou curtinho", "Pra ler com calma"];
const marcas = l => l.temas;
const LIVROS = [
  {"titulo": "Sociedade do Cansaço", "autor": "Byung-Chul Han", "nota": 3.5, "capa": "imagens/capa-sociedade-do-cansaco.jpg", "porque": "Concordei com parte da crítica à cobrança por produzir, mas a escrita me frustrou. Vale mais pela pergunta que provoca do que pela facilidade da leitura.", "praQuem": "Quem quer pensar sobre produtividade e esgotamento e topa um ensaio curto, mas denso.", "temas": ["Sociedade e história", "Comportamento e autoconhecimento", "Pra ler com calma"], "genero": "Humanidades"},
  {"titulo": "Capitães da Areia", "autor": "Jorge Amado", "nota": 3.5, "capa": "imagens/capa-capitaes-da-areia.jpg", "porque": "Me fez pensar em como entender o abandono daqueles meninos sem passar por cima do mal que também fazem. Não foi uma leitura confortável.", "praQuem": "Quem gosta de clássicos brasileiros que rendem discussão sobre abandono, violência e responsabilidade.", "temas": ["Sociedade e história", "Clássicos", "Histórias humanas", "Pra chorar"], "genero": "Ficção literária"},
  {"titulo": "Dieta da Poesia", "autor": "Afonso Cruz", "nota": 3.5, "capa": "imagens/capa-dieta-da-poesia.jpg", "porque": "Um menino troca a comilança pelos livros. Gostei do humor com que Afonso Cruz conta essa troca e do que ela muda no jeito de o menino ver o mundo.", "praQuem": "Quem quer uma história curta e divertida pra ler por puro prazer.", "temas": ["Histórias humanas", "Pra rir", "Leve ou curtinho"], "genero": "Ficção literária"},
  {"titulo": "E Não Sobrou Nenhum", "autor": "Agatha Christie", "nota": 4.0, "capa": "imagens/capa-08.jpg", "porque": "Demorei a me entender com tantos personagens, mas depois quis descobrir quem estava por trás de tudo. O que mais me interessou foi a facilidade de confundir justiça com vaidade.", "praQuem": "Quem gosta de mistério em lugar isolado, de desconfiar de todo mundo e de juntar pistas.", "temas": ["Mistério e terror", "Clássicos", "Com tensão"], "genero": "Terror e mistério"},
  {"titulo": "A Cabeça do Santo", "autor": "Socorro Acioli", "nota": 4.5, "capa": "imagens/capa-09.webp", "porque": "Ri com um realismo mágico em que eu pescava as referências e as piadas. O final não me convenceu, mas o caminho até lá valeu a leitura.", "praQuem": "Quem quer uma história brasileira leve, divertida e com uma boa dose de absurdo.", "temas": ["Histórias humanas", "Pra rir", "Leve ou curtinho"], "genero": "Ficção literária"},
  {"titulo": "Diário do Subsolo", "autor": "Fiódor Dostoiévski", "nota": 4.0, "capa": "imagens/capa-diario-do-subsolo.jpg", "porque": "A princípio, o protagonista só me deu raiva. Dias depois, achei genial o jeito como ele defende uma coisa, faz outra e nem admite o quanto quer ser aceito.", "praQuem": "Quem gosta de ficção psicológica e tem paciência pra um narrador difícil de aguentar.", "temas": ["Clássicos", "Histórias humanas", "Pra ler com calma"], "genero": "Ficção literária"},
  {"titulo": "Em Guarda", "autor": "William Lane Craig", "nota": 5.0, "capa": "imagens/capa-07.jpg", "porque": "Me ajudou a pensar nas razões da minha fé. É livro de estudar, voltar e, no meu caso, ler com o Google aberto.", "praQuem": "Cristãos e curiosos que queiram examinar argumentos sobre a existência de Deus, com tempo pra pensar neles.", "temas": ["Fé cristã", "Pra ler com calma"], "genero": "Teologia"},
  {"titulo": "O Conto da Aia", "autor": "Margaret Atwood", "nota": 4.5, "capa": "imagens/capa-o-conto-da-aia.jpg", "porque": "Gosto de como essa distopia dá medo sem parecer distante: direitos que a gente toma como garantidos podem ser desmontados, inclusive em nome da religião.", "praQuem": "Quem procura uma distopia tensa sobre poder e direitos das mulheres.", "temas": ["Distopia e ficção científica", "Clássicos", "Com tensão"], "genero": "Ficção científica"},
  {"titulo": "Duna", "autor": "Frank Herbert", "nota": 4.5, "capa": "imagens/capa-duna.jpg", "porque": "", "praQuem": "", "temas": ["Distopia e ficção científica", "Clássicos", "Pra ler com calma"], "genero": "Ficção científica"},
  {"titulo": "As Intermitências da Morte", "autor": "José Saramago", "nota": 4.5, "capa": "imagens/capa-as-intermitencias-da-morte.jpg", "porque": "Num país onde ninguém mais morre, até o governo e as funerárias precisam se reinventar. O que eu mais gostei foi ver Saramago levar essa ideia absurda a sério até nas consequências mais práticas.", "praQuem": "Quem gosta de ficção que faz pensar sobre como a sociedade funciona e sobre o lugar da morte na nossa vida.", "temas": ["Sociedade e história", "Histórias humanas"], "genero": "Ficção literária"},
  {"titulo": "Guia Prático do Eneagrama", "autor": "Beatrice Chestnut e Urânio Paes", "nota": 4.5, "capa": "imagens/capa-guia-pratico-do-eneagrama.jpg", "porque": "O guia apresenta os nove tipos do eneagrama e explica as motivações, os pontos fortes e as dificuldades que o modelo associa a cada um. Gostei de usar a leitura pra pensar no meu jeito de ser e no das pessoas à minha volta.", "praQuem": "Quem tem curiosidade sobre personalidade e gosta de observar o próprio jeito de reagir e conviver.", "temas": ["Comportamento e autoconhecimento", "Pra usar na vida e no trabalho"], "genero": "Métodos e estratégias"},
  {"titulo": "O Deus que Destrói Sonhos", "autor": "Rodrigo Bibo", "nota": 4.5, "capa": "imagens/capa-o-deus-que-destroi-sonhos.jpg", "porque": "É uma leitura curta e acessível que confronta a ideia de que, se eu obedeço, Deus me deve alguma coisa. Gostei de como o livro tira o foco da recompensa e põe a pergunta em quem Deus é.", "praQuem": "Cristãos que querem conhecer melhor quem Deus é e aprofundar a fé, em vez de tratar a relação com Ele como obediência em troca de recompensa.", "temas": ["Fé cristã"], "genero": "Teologia"},
  {"titulo": "Sapiens", "autor": "Yuval Noah Harari", "nota": 4.5, "capa": "imagens/capa-sapiens.jpg", "porque": "Me fez olhar de outro jeito pra coisas que parecem naturais, como o valor do dinheiro. Aprendi muito, embora algumas hipóteses tenham me parecido tratadas com certeza demais.", "praQuem": "Quem gosta de grandes perguntas sobre a história humana e topa ler sem comprar todas as teses do autor.", "temas": ["Sociedade e história", "Pra ler com calma"], "genero": "Humanidades"},
  {"titulo": "A Arte da Guerra", "autor": "Sun Tzu", "nota": 4.0, "capa": "imagens/capa-a-arte-da-guerra.jpg", "porque": "Achei surpreendentemente aplicável fora da guerra: antes de agir, vale conhecer a si mesmo, o outro e o contexto.", "praQuem": "Quem quer pensar estratégia no dia a dia sem começar por um manual enorme.", "temas": ["Pra usar na vida e no trabalho", "Clássicos", "Leve ou curtinho"], "genero": "Métodos e estratégias"},
  {"titulo": "Até que Nada Mais Importe", "autor": "Luciano Subirá", "nota": 4.0, "capa": "imagens/capa-ate-que-nada-mais-importe.jpg", "porque": "Luciano Subirá parte da ideia bíblica de colocar Deus em primeiro lugar e pergunta o que isso muda na prática. O que me marcou foi ele falar da própria dificuldade, em vez de escrever como quem já resolveu tudo.", "praQuem": "Cristãos dispostos a rever suas prioridades, sabendo que é uma leitura de confronto, não uma receita pronta.", "temas": ["Fé cristã"], "genero": "Teologia"},
  {"titulo": "Vamos Comprar um Poeta", "autor": "Afonso Cruz", "nota": 5.0, "capa": "imagens/capa-vamos-comprar-um-poeta.jpg", "porque": "Ouvi fazendo faxina e ri do começo ao fim. Num mundo em que até sentimento vira porcentagem, um poeta bagunça a ideia de que tudo precisa ser útil.", "praQuem": "Quem gosta de sátira curta ou quer uma história divertida sobre o que a arte faz com a gente.", "temas": ["Distopia e ficção científica", "Histórias humanas", "Pra rir", "Leve ou curtinho"], "genero": "Ficção literária"},
  {"titulo": "A Coragem de Envelhecer", "autor": "Becca Levy", "nota": 4.0, "capa": "imagens/capa-a-coragem-de-envelhecer.jpg", "porque": "Becca Levy reúne pesquisas e histórias sobre como a cultura pode influenciar o jeito de envelhecer. O livro me fez reparar em preconceitos tão comuns que às vezes passam batido.", "praQuem": "Em qualquer idade, pra quem topa questionar o que parece inevitável sobre a velhice. Afinal, no melhor dos cenários, todo mundo vai envelhecer.", "temas": ["Sociedade e história", "Comportamento e autoconhecimento"], "genero": "Humanidades"},
  {"titulo": "Eu que Nunca Conheci os Homens", "autor": "Jacqueline Harpman", "nota": 4.5, "capa": "imagens/capa-06.jpg", "porque": "O mistério me prendeu até o fim. Quis muito ter respostas, mas depois pensei que talvez ficar sem elas fosse parte do que a autora queria fazer comigo.", "praQuem": "Quem gosta de distopia sobre liberdade e vínculos, e não precisa que o final explique tudo.", "temas": ["Distopia e ficção científica", "Pra chorar", "Com tensão"], "genero": "Ficção científica"},
  {"titulo": "O Deus Pródigo", "autor": "Timothy Keller", "nota": 5.0, "capa": "imagens/capa-05.jpg", "porque": "Mudou meu jeito de ler uma parábola que eu achava que já conhecia. O irmão que ficou em casa também estava perdido: tratava o amor do pai como recompensa.", "praQuem": "Especialmente quem está na igreja há muito tempo e quer repensar a diferença entre graça e merecimento.", "temas": ["Fé cristã"], "genero": "Teologia"},
  {"titulo": "E Eu Não Sou uma Mulher?", "autor": "Sojourner Truth", "nota": 4.0, "capa": "imagens/capa-e-eu-nao-sou-uma-mulher.jpg", "porque": "O que mais me marcou foi conhecer a fé de Sojourner Truth nas palavras dela, em vez de saber da sua vida só por um resumo histórico.", "praQuem": "Quem quer conhecer de perto a trajetória de uma abolicionista cristã, com foco no testemunho de fé mais do que na atuação pública.", "temas": ["Fé cristã", "Sociedade e história", "Pra chorar"], "genero": "Humanidades"},
  {"titulo": "A Cor que Caiu do Espaço", "autor": "H. P. Lovecraft", "nota": 4.0, "capa": "imagens/capa-a-cor-que-caiu-do-espaco.jpg", "porque": "Foi um terror que me fascinou mais do que me assustou. O medo vem de uma coisa que você nem consegue imaginar direito, e é justamente isso que prende.", "praQuem": "Quem tem curiosidade por terror cósmico ou prefere o medo do desconhecido a histórias de demônios.", "temas": ["Mistério e terror", "Com tensão", "Leve ou curtinho"], "genero": "Terror e mistério"},
  {"titulo": "Blade Runner", "autor": "Philip K. Dick", "nota": 4.0, "capa": "imagens/capa-blade-runner.jpg", "porque": "Eu não gostava do filme, mas o livro me surpreendeu. Gostei de como ele usa a relação com os animais pra perguntar o que é empatia e o que uma máquina poderia só imitar.", "praQuem": "Quem gosta de ficção científica que discute tecnologia sem deixar de perguntar o que nos faz humanos.", "temas": ["Distopia e ficção científica", "Clássicos"], "genero": "Ficção científica"},
  {"titulo": "Storytelling com Dados", "autor": "Cole Nussbaumer Knaflic", "nota": 5.0, "capa": "imagens/capa-02.webp", "porque": "É um guia prático que mostra, com exemplos de antes e depois, como transformar dados numa mensagem clara. É daqueles que eu ainda consulto quando quero rever um exemplo.", "praQuem": "Quem trabalha com informação e precisa comunicar o que importa num gráfico, relatório ou apresentação. Não precisa ser designer pra aproveitar.", "temas": ["Pra usar na vida e no trabalho", "Pra ler com calma"], "genero": "Métodos e estratégias"},
  {"titulo": "O Animal Social", "autor": "Elliot Aronson e Joshua Aronson", "nota": 5.0, "capa": "imagens/capa-03.jpg", "porque": "Pra mim, é quase um manual do ser humano. Adorei os exemplos de como a gente acha que está raciocinando quando, na verdade, só está justificando o que já fez.", "praQuem": "Quem quer entender melhor o próprio comportamento e o peso que os outros têm nas nossas decisões.", "temas": ["Comportamento e autoconhecimento", "Pra ler com calma"], "genero": "Humanidades"},
  {"titulo": "Drácula", "autor": "Bram Stoker", "nota": 4.0, "capa": "imagens/capa-dracula.jpg", "porque": "Cartas, diários e recortes vão montando a história do conde Drácula, bem menos caricato do que nas versões que eu conhecia.", "praQuem": "Quem quer descobrir um clássico na fonte ou só está a fim de uma boa história de vampiro, com clima gótico e suspense.", "temas": ["Mistério e terror", "Clássicos", "Com tensão"], "genero": "Terror e mistério"},
  {"titulo": "Conversas sobre Política", "autor": "Rubem Alves", "nota": 4.0, "capa": "imagens/capa-conversas-sobre-politica.jpg", "porque": "Eu esperava uma discussão mais aprofundada, mas gostei de ouvir Rubem Alves pensar política por meio de parábolas. Parece um bom professor conversando.", "praQuem": "Quem quer refletir sobre política sem entrar num tratado ou num debate partidário.", "temas": ["Sociedade e história", "Leve ou curtinho"], "genero": "Humanidades"},
  {"titulo": "A Arte e a Bíblia", "autor": "Francis A. Schaeffer", "nota": 4.5, "capa": "imagens/capa-a-arte-e-a-biblia.jpg", "porque": "É uma leitura leve que tira a arte da caixinha do “só vale se for religiosa”. Gostei de pensar na criação artística como uma expressão da fé, sem precisar transformar tudo em propaganda.", "praQuem": "Cristãos que criam ou que querem repensar o lugar da arte na igreja.", "temas": ["Fé cristã", "Leve ou curtinho"], "genero": "Teologia"},
  {"titulo": "A Estrada", "autor": "Cormac McCarthy", "nota": 4.5, "capa": "imagens/capa-01.webp", "porque": "Li devagar pra ficar um pouco mais com o pai e o filho. Foi a relação dos dois, mais do que a catástrofe, que fez a leitura valer pra mim.", "praQuem": "Quem quer uma história pós-apocalíptica mais íntima do que cheia de ação e está disposto a ler algo triste.", "temas": ["Distopia e ficção científica", "Pra chorar", "Com tensão"], "genero": "Ficção literária"},
  {"titulo": "A Desumanização", "autor": "Valter Hugo Mãe", "nota": 4.0, "capa": "imagens/capa-a-desumanizacao-brasil.jpg", "porque": "A voz poética de uma menina em luto me prendeu, mesmo quando o que ela narrava me revoltava. É daqueles livros que eu amei e odiei ao mesmo tempo.", "praQuem": "Quem gosta de prosa poética e tem disposição pra uma história pesada, com luto e abuso.", "temas": ["Histórias humanas", "Pra chorar"], "genero": "Ficção literária"}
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
const bt = t => `<button type="button" class="rl-chip" aria-pressed="false">${esc(t)}</button>`;
chips.innerHTML = `<span class="rl-grupo">Sobre o quê</span>` + SOBRE.map(bt).join('') + `<span class="rl-grupo">Que clima</span>` + CLIMA.map(bt).join('');
chips.addEventListener('click', e => {
  const b = e.target.closest('.rl-chip'); if (!b) return;
  const t = b.textContent;
  escolhidos.has(t) ? escolhidos.delete(t) : escolhidos.add(t);
  b.setAttribute('aria-pressed', String(escolhidos.has(t)));
  chips.querySelectorAll('.rl-chip').forEach(c => c.disabled = escolhidos.size >= AJUSTES.MAX_TEMAS && !escolhidos.has(c.textContent));
  monta();
});

const disco = $('.rl-disco'), aneis = $('.rl-aneis'), btn = $('.rl-girar'), rec = $('.rl-rec');
let slots = [], giro = 0, girando = false, melhor = 0, ultimo = null;
function monta() {
  // entram no disco todos os livros que batem com pelo menos um tema escolhido. Sem porquê, fica de fora.
  const candidatos = LIVROS.filter(l => l.porque);
  const base = embaralha(escolhidos.size ? candidatos.filter(l => l.temas.some(t => escolhidos.has(t))) : candidatos);
  slots = [...base];
  while (slots.length < AJUSTES.MIN_CAPAS) slots.push(...embaralha(base));
  if (base.length < AJUSTES.MIN_CAPAS) slots = slots.slice(0, AJUSTES.MIN_CAPAS);
  const N = slots.length;
  aneis.innerHTML = slots.map((l, i) =>
    `<div class="rl-slot" style="--a:${i * 360 / N}deg;--tilt:${AJUSTES.INCLINACAO}deg;z-index:${i + 1}"><img src="${l.capa}" alt="" loading="lazy"></div>`).join('');
}
function rotulo(l) {
  if (!escolhidos.size) return esc(l.temas.join(' · '));
  const bate = l.temas.filter(t => escolhidos.has(t));
  if (!bate.length) return 'Nenhum livro meu junta tudo isso, mas esse chega perto';
  return (bate.length < escolhidos.size ? `Bateu com ${bate.length} de ${escolhidos.size}: ` : 'Bateu com: ') + esc(bate.join(' · '));
}
function mostra(l) {
  const sel = seloDe(l);
  rec.innerHTML = `<div class="rl-cartao"><img src="${l.capa}" alt="Capa de ${esc(l.titulo)}"><div><span class="rl-tema">${rotulo(l)}</span>` +
    `<h3>${esc(l.titulo)}</h3><p class="rl-autor">${esc(l.autor)}</p><p class="rl-est" aria-label="${l.nota} estrelas">${estrelas(l.nota)}</p>` +
    `<p class="rl-porque${l.porque ? '' : ' prov'}">${l.porque ? esc(l.porque) : 'Aqui entra o meu porquê, em uma ou duas frases. (provisório)'}</p>` +
    (l.praQuem ? `<p class="rl-praquem"><b>Pra quem</b>${esc(l.praQuem)}</p>` : '') + `</div>` +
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
  const N = slots.length, passo = 360 / N;
  let opcoes = slots.map((l, k) => k).filter(k => slots[k] !== ultimo); if (!opcoes.length) opcoes = slots.map((l, k) => k);
  const i = opcoes[Math.floor(Math.random() * opcoes.length)]; ultimo = slots[i];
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

