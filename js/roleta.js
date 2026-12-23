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
  {"titulo": "Sociedade do Cansaço", "autor": "Byung-Chul Han", "nota": 3.5, "capa": "imagens/capa-sociedade-do-cansaco.jpg", "sobre": "Ensaio sobre como a cobrança por produzir passou a vir de dentro de nós, e o esgotamento que isso causa.", "porque": "Concordei com parte da crítica à cobrança por produzir, mas a escrita me frustrou. Vale mais pela pergunta que provoca do que pela facilidade da leitura.", "praQuem": "Quem quer pensar sobre produtividade e esgotamento e topa um ensaio curto, mas denso.", "temas": ["Sociedade e história", "Comportamento e autoconhecimento", "Pra ler com calma"], "genero": "Humanidades"},
  {"titulo": "Capitães da Areia", "autor": "Jorge Amado", "nota": 3.5, "capa": "imagens/capa-capitaes-da-areia.jpg", "sobre": "Meninos abandonados vivem juntos num trapiche em Salvador e fazem do grupo um jeito de sobreviver às ruas.", "porque": "Me fez pensar em como entender o abandono daqueles meninos sem passar por cima do mal que também fazem. Não foi uma leitura confortável.", "praQuem": "Quem gosta de clássicos brasileiros que rendem discussão sobre abandono, violência e responsabilidade.", "temas": ["Sociedade e história", "Clássicos", "Histórias humanas", "Pra chorar"], "genero": "Ficção literária"},
  {"titulo": "Dieta da Poesia", "autor": "Afonso Cruz", "nota": 3.5, "capa": "imagens/capa-dieta-da-poesia.jpg", "sobre": "Um menino que subia nos livros para alcançar a comida passa a fazer o contrário, e isso muda o seu apetite pelo mundo.", "porque": "Um menino troca a comilança pelos livros. Gostei do humor com que Afonso Cruz conta essa troca e do que ela muda no jeito de o menino ver o mundo.", "praQuem": "Quem quer uma história curta e divertida pra ler por puro prazer.", "temas": ["Histórias humanas", "Pra rir", "Leve ou curtinho"], "genero": "Ficção literária"},
  {"titulo": "E Não Sobrou Nenhum", "autor": "Agatha Christie", "nota": 4.0, "capa": "imagens/capa-08.jpg", "sobre": "Dez desconhecidos são levados a uma ilha, acusados de crimes do passado, e começam a morrer um a um.", "porque": "Demorei a me entender com tantos personagens, mas depois quis descobrir quem estava por trás de tudo. O que mais me interessou foi a fragilidade e hipocrisia da justiça humana na história.", "praQuem": "Quem gosta de mistério em lugar isolado, de desconfiar de todo mundo e de juntar pistas.", "temas": ["Mistério e terror", "Clássicos", "Com tensão"], "genero": "Terror e mistério"},
  {"titulo": "A Cabeça do Santo", "autor": "Socorro Acioli", "nota": 4.5, "capa": "imagens/capa-09.webp", "sobre": "No sertão do Ceará, Samuel se abriga dentro da cabeça oca de uma estátua de Santo Antônio e passa a ouvir as orações das mulheres da cidade.", "porque": "Ri com um realismo mágico em que eu pescava as referências e as piadas. O final não me convenceu, mas o caminho até lá valeu a leitura.", "praQuem": "Quem quer uma história brasileira leve, divertida e com uma boa dose de absurdo.", "temas": ["Histórias humanas", "Pra rir", "Leve ou curtinho"], "genero": "Ficção literária"},
  {"titulo": "Diário do Subsolo", "autor": "Fiódor Dostoiévski", "nota": 4.0, "capa": "imagens/capa-diario-do-subsolo.jpg", "sobre": "Um homem isolado em São Petersburgo escreve sobre as próprias contradições e sobre como deseja e sabota a companhia dos outros.", "porque": "A princípio, o protagonista só me deu raiva. Dias depois, achei genial o jeito como ele defende uma coisa, faz outra e continua sendo incapaz de se perceber e agir coerentemente com o que pensa.", "praQuem": "Quem gosta de ficção psicológica e tem paciência pra um narrador difícil de aguentar.", "temas": ["Clássicos", "Histórias humanas", "Pra ler com calma"], "genero": "Ficção literária"},
  {"titulo": "Em Guarda", "autor": "William Lane Craig", "nota": 5.0, "capa": "imagens/capa-07.jpg", "sobre": "Um manual de apologética: argumentos para a existência de Deus, a ressurreição e o problema do sofrimento.", "porque": "Me apresentou à apologética cristã e me ajudou a pensar sobre os fundamentos racionais da minha fé. Gosto de como o autor reúne argumentos filosóficos e científicos para tratar de questões tão profundas como a existência de Deus. É um livro daqueles de ler, pensar e voltar muitas vezes.", "praQuem": "Cristãos e curiosos que queiram examinar argumentos sobre a existência de Deus, com tempo pra pensar neles.", "temas": ["Fé cristã", "Pra ler com calma"], "genero": "Teologia"},
  {"titulo": "O Conto da Aia", "autor": "Margaret Atwood", "nota": 4.5, "capa": "imagens/capa-o-conto-da-aia.jpg", "sobre": "Num regime que controla o corpo das mulheres, Offred é obrigada a gerar filhos para uma família poderosa.", "porque": "Uma distopia que dá medo sem parecer distante: mostra como direitos que a gente toma como garantidos podem ser desmontados aos poucos, quando ideias perigosas ganham proporção, se utilizando da distorção de algo originalmente bom, como a fé.", "praQuem": "Quem procura uma distopia tensa sobre poder e direitos das mulheres.", "temas": ["Distopia e ficção científica", "Clássicos", "Com tensão"], "genero": "Ficção científica"},
  {"titulo": "Duna", "autor": "Frank Herbert", "nota": 4.5, "capa": "imagens/capa-duna.jpg", "sobre": "Num planeta deserto que produz a riqueza mais cobiçada do império, o jovem Paul entra numa disputa de poder, fé e sobrevivência.", "porque": "Pela riqueza do universo que Frank Herbert construiu: mesmo num cenário fictício, poder, recursos naturais e religião parecem muito reais. Levanta reflexões que continuam pós-leitura.", "praQuem": "Quem quer mergulhar numa ficção científica com intriga política e num mundo cheio de regras próprias.", "temas": ["Distopia e ficção científica", "Clássicos", "Pra ler com calma"], "genero": "Ficção científica"},
  {"titulo": "As Intermitências da Morte", "autor": "José Saramago", "nota": 4.5, "capa": "imagens/capa-as-intermitencias-da-morte.jpg", "sobre": "Num país sem nome, as pessoas param de morrer, e o que parecia festa vira um problema para todo mundo.", "porque": "Num país onde ninguém mais morre, até o governo e as funerárias precisam se reinventar. O que eu mais gostei foi ver Saramago levar essa ideia absurda a sério até nas consequências mais práticas.", "praQuem": "Quem gosta de ficção que faz pensar sobre como a sociedade funciona e sobre o lugar da morte na nossa vida.", "temas": ["Sociedade e história", "Histórias humanas"], "genero": "Ficção literária"},
  {"titulo": "Guia Prático do Eneagrama", "autor": "Beatrice Chestnut e Urânio Paes", "nota": 4.5, "capa": "imagens/capa-guia-pratico-do-eneagrama.jpg", "sobre": "Apresenta os nove tipos do eneagrama, com exercícios para reconhecer os próprios padrões de comportamento.", "porque": "O guia apresenta os nove tipos do eneagrama e explica as motivações, os pontos fortes e as dificuldades que o modelo associa a cada um. Gostei de usar a leitura pra pensar no meu jeito de ser e no das pessoas à minha volta.", "praQuem": "Quem tem curiosidade sobre personalidade e gosta de observar o próprio jeito de reagir e conviver.", "temas": ["Comportamento e autoconhecimento", "Pra usar na vida e no trabalho"], "genero": "Métodos e estratégias"},
  {"titulo": "O Deus que Destrói Sonhos", "autor": "Rodrigo Bibo", "nota": 4.5, "capa": "imagens/capa-o-deus-que-destroi-sonhos.jpg", "sobre": "Questiona a ideia de que seguir a Deus é ter a aprovação dele para os nossos planos.", "porque": "É uma leitura curta e acessível que confronta a ideia de que, se eu obedeço, Deus me deve alguma coisa. Gostei de como o livro tira o foco da recompensa e põe a pergunta em quem Deus é.", "praQuem": "Cristãos que querem conhecer melhor quem Deus é e aprofundar a fé, em vez de tratar a relação com Ele como obediência em troca de recompensa.", "temas": ["Fé cristã"], "genero": "Teologia"},
  {"titulo": "Sapiens", "autor": "Yuval Noah Harari", "nota": 4.5, "capa": "imagens/capa-sapiens.jpg", "sobre": "A história da humanidade contada pelas revoluções cognitiva, agrícola e científica, e pelas crenças que nos fazem cooperar.", "porque": "Me fez olhar de outro jeito pra coisas que parecem naturais, como o uso do dinheiro na sociedade. Aprendi muito, embora algumas hipóteses tenham me parecido questionáveis.", "praQuem": "Quem gosta de grandes perguntas sobre a história humana e topa ler sem comprar todas as teses do autor.", "temas": ["Sociedade e história", "Pra ler com calma"], "genero": "Humanidades"},
  {"titulo": "A Arte da Guerra", "autor": "Sun Tzu", "nota": 4.0, "capa": "imagens/capa-a-arte-da-guerra.jpg", "sobre": "O clássico tratado chinês de estratégia: preparação, informação e adaptação valem tanto quanto a força.", "porque": "Achei surpreendentemente aplicável fora da guerra: antes de agir, vale conhecer a si mesmo, o outro e o contexto.", "praQuem": "Quem quer pensar estratégia no dia a dia sem começar por um manual enorme.", "temas": ["Pra usar na vida e no trabalho", "Clássicos", "Leve ou curtinho"], "genero": "Métodos e estratégias"},
  {"titulo": "Até que Nada Mais Importe", "autor": "Luciano Subirá", "nota": 4.0, "capa": "imagens/capa-ate-que-nada-mais-importe.jpg", "sobre": "Questiona uma fé medida por metas e campanhas e propõe olhar para a motivação por trás das práticas.", "porque": "Luciano Subirá parte da ideia bíblica de colocar Deus em primeiro lugar e pergunta o que isso muda na prática. O que me marcou foi ele falar da própria dificuldade, em vez de escrever como quem já resolveu tudo.", "praQuem": "Cristãos dispostos a rever suas prioridades, sabendo que é uma leitura de confronto, não uma receita pronta.", "temas": ["Fé cristã"], "genero": "Teologia"},
  {"titulo": "Vamos Comprar um Poeta", "autor": "Afonso Cruz", "nota": 5.0, "capa": "imagens/capa-vamos-comprar-um-poeta.jpg", "sobre": "Numa sociedade que mede tudo, uma menina convence o pai a comprar um poeta.", "porque": "Ouvi fazendo faxina e amei do começo ao fim. Num mundo em que até sentimentos viram métrica, um poeta bagunça a ideia de que tudo precisa ter utilidade prática pra ter valor.", "praQuem": "Quem gosta de sátira curta ou quer uma história divertida sobre o que a arte faz com a gente.", "temas": ["Distopia e ficção científica", "Histórias humanas", "Pra rir", "Leve ou curtinho"], "genero": "Ficção literária"},
  {"titulo": "A Coragem de Envelhecer", "autor": "Becca Levy", "nota": 4.0, "capa": "imagens/capa-a-coragem-de-envelhecer.jpg", "sobre": "Pesquisas sobre como as nossas crenças sobre a velhice afetam a saúde e o jeito de envelhecer.", "porque": "Becca Levy reúne pesquisas e histórias sobre como a cultura pode influenciar o jeito de envelhecer. O livro me fez reparar em preconceitos tão comuns que às vezes passam batido.", "praQuem": "Em qualquer idade, pra quem topa questionar o que parece inevitável sobre a velhice. Afinal, no melhor dos cenários, todo mundo vai envelhecer.", "temas": ["Sociedade e história", "Comportamento e autoconhecimento"], "genero": "Humanidades"},
  {"titulo": "Eu que Nunca Conheci os Homens", "autor": "Jacqueline Harpman", "nota": 4.5, "capa": "imagens/capa-06.jpg", "sobre": "Quarenta mulheres vivem presas numa jaula subterrânea, e a mais jovem tenta imaginar uma liberdade que nunca conheceu.", "porque": "O mistério me prendeu até o fim. Quis muito ter respostas, mas depois pensei que talvez ficar sem elas fosse parte do que a autora queria fazer comigo.", "praQuem": "Quem gosta de distopia sobre liberdade e vínculos, e não precisa que o final explique tudo.", "temas": ["Distopia e ficção científica", "Pra chorar", "Com tensão"], "genero": "Ficção científica"},
  {"titulo": "O Deus Pródigo", "autor": "Timothy Keller", "nota": 5.0, "capa": "imagens/capa-05.jpg", "sobre": "Uma releitura da parábola do filho pródigo que olha para os dois irmãos, e não só para o que foi embora.", "porque": "Mudou meu jeito de ler uma parábola que eu achava que já conhecia. O irmão mais velho também estava perdido: não conhecia o amor do pai por ele, e, da sua forma, vivia também na expectativa de uma recompensa.", "praQuem": "Especialmente quem está na igreja há muito tempo e quer repensar a diferença entre graça e merecimento.", "temas": ["Fé cristã"], "genero": "Teologia"},
  {"titulo": "E Eu Não Sou uma Mulher?", "autor": "Sojourner Truth", "nota": 4.0, "capa": "imagens/capa-e-eu-nao-sou-uma-mulher.jpg", "sobre": "Sojourner Truth conta a sua vida na escravidão, a conquista da liberdade e o papel da fé na sua luta.", "porque": "O que mais me marcou foi conhecer a fé de Sojourner Truth nas palavras dela, em vez de saber da sua vida só por um resumo histórico.", "praQuem": "Quem quer conhecer de perto a trajetória de uma abolicionista cristã, com foco no testemunho de fé mais do que na atuação pública.", "temas": ["Fé cristã", "Sociedade e história", "Pra chorar"], "genero": "Humanidades"},
  {"titulo": "A Cor que Caiu do Espaço", "autor": "H. P. Lovecraft", "nota": 4.0, "capa": "imagens/capa-a-cor-que-caiu-do-espaco.jpg", "sobre": "Um meteorito cai numa fazenda, e uma cor que ninguém consegue descrever começa a tomar conta do lugar.", "porque": "Foi um terror que me fascinou mais do que me assustou. O medo vem da ilustração daquilo que não conseguimos compreender, e é justamente isso que prende.", "praQuem": "Quem tem curiosidade por terror cósmico ou prefere o medo do desconhecido a histórias de demônios.", "temas": ["Mistério e terror", "Com tensão", "Leve ou curtinho"], "genero": "Terror e mistério"},
  {"titulo": "Blade Runner", "autor": "Philip K. Dick", "nota": 4.0, "capa": "imagens/capa-blade-runner.jpg", "sobre": "Num mundo devastado, o caçador Rick Deckard persegue androides quase impossíveis de distinguir de pessoas.", "porque": "Eu não gostava do filme, mas o livro me surpreendeu. Gostei de como ele usa a relação com os animais pra levantar questões sobre a empatia humana e o que uma máquina poderia só imitar.", "praQuem": "Quem gosta de ficção científica que discute tecnologia sem deixar de perguntar o que nos faz humanos.", "temas": ["Distopia e ficção científica", "Clássicos"], "genero": "Ficção científica"},
  {"titulo": "Storytelling com Dados", "autor": "Cole Nussbaumer Knaflic", "nota": 5.0, "capa": "imagens/capa-02.webp", "sobre": "Como transformar dados em gráficos claros, com exemplos de antes e depois.", "porque": "É um guia prático que mostra, com exemplos de antes e depois, como transformar dados numa mensagem clara. É daqueles que eu ainda consulto quando quero rever um exemplo.", "praQuem": "Quem trabalha com informação e precisa comunicar o que importa num gráfico, relatório ou apresentação. Não precisa ser designer pra aproveitar.", "temas": ["Pra usar na vida e no trabalho", "Pra ler com calma"], "genero": "Métodos e estratégias"},
  {"titulo": "O Animal Social", "autor": "Elliot Aronson e Joshua Aronson", "nota": 5.0, "capa": "imagens/capa-03.jpg", "sobre": "Experimentos e situações do dia a dia que mostram o quanto os outros influenciam o que pensamos e fazemos.", "porque": "Pra mim, é quase um manual do ser humano. Adorei os exemplos de como a gente acha que está raciocinando quando, na verdade, só está justificando o que já fez.", "praQuem": "Quem quer entender melhor o próprio comportamento e o peso que os outros têm nas nossas decisões.", "temas": ["Comportamento e autoconhecimento", "Pra ler com calma"], "genero": "Humanidades"},
  {"titulo": "Drácula", "autor": "Bram Stoker", "nota": 4.0, "capa": "imagens/capa-dracula.jpg", "sobre": "Contada por cartas e diários, a história de Jonathan Harker e da ameaça que sai do castelo do conde rumo à Inglaterra.", "porque": "Cartas, diários e recortes vão montando a história do conde Drácula, bem menos caricato do que nas versões que eu conhecia.", "praQuem": "Quem quer descobrir um clássico na fonte ou só está a fim de uma boa história de vampiro, com clima gótico e suspense.", "temas": ["Mistério e terror", "Clássicos", "Com tensão"], "genero": "Terror e mistério"},
  {"titulo": "Conversas sobre Política", "autor": "Rubem Alves", "nota": 4.0, "capa": "imagens/capa-conversas-sobre-politica.jpg", "sobre": "Crônicas de Rubem Alves sobre poder, convivência e o que ainda dá para mudar na vida em comum.", "porque": "Eu esperava uma discussão mais aprofundada, mas gostei de ouvir Rubem Alves pensar política por meio de parábolas. Parece um bom professor conversando.", "praQuem": "Quem quer refletir sobre política sem entrar num tratado ou num debate partidário.", "temas": ["Sociedade e história", "Leve ou curtinho"], "genero": "Humanidades"},
  {"titulo": "A Arte e a Bíblia", "autor": "Francis A. Schaeffer", "nota": 4.5, "capa": "imagens/capa-a-arte-e-a-biblia.jpg", "sobre": "Dois ensaios sobre o lugar da arte na vida cristã, sem exigir que toda obra tenha tema religioso.", "porque": "É uma leitura leve que tira a arte da caixinha do “só vale se for com propósito marketeiro”. Gostei de pensar na criação artística como uma expressão da fé e do amor a Deus, sem precisar transformar tudo em propaganda.", "praQuem": "Cristãos que criam ou que querem repensar o lugar da arte na igreja.", "temas": ["Fé cristã", "Leve ou curtinho"], "genero": "Teologia"},
  {"titulo": "A Estrada", "autor": "Cormac McCarthy", "nota": 4.5, "capa": "imagens/capa-01.webp", "sobre": "Depois de uma catástrofe, um pai e um filho atravessam uma paisagem coberta de cinzas rumo ao litoral.", "porque": "Li devagar pra ficar um pouco mais com o pai e o filho. Foi a relação dos dois, mais do que a catástrofe, que fez a leitura valer pra mim.", "praQuem": "Quem quer uma história pós-apocalíptica mais íntima do que cheia de ação e está disposto a ler algo triste.", "temas": ["Distopia e ficção científica", "Pra chorar", "Com tensão"], "genero": "Ficção literária"},
  {"titulo": "A Desumanização", "autor": "Valter Hugo Mãe", "nota": 4.0, "capa": "imagens/capa-a-desumanizacao-brasil.jpg", "sobre": "Na Islândia, uma menina perde a irmã gêmea e tenta descobrir quem é sem ela.", "porque": "A voz poética de uma menina em luto me prendeu, mesmo quando o que ela narrava me revoltava. É daqueles livros que eu amei e odiei ao mesmo tempo. Me fez refletir muito, sobre muita coisa.", "praQuem": "Quem gosta de prosa poética e tem disposição pra uma história pesada, com luto e abuso.", "temas": ["Histórias humanas", "Pra chorar"], "genero": "Ficção literária"}
];

// selos (adesivos) de cada livro, com as frases da Analine (doc "Selos-meme da roleta", 21/12).
// No cartão aparecem até 3; se o livro tiver mais, sorteia 3 a cada rodada.
// Frases que se repetem em 2 livros ou mais viram "Livros pela vibe" na cartela.
const RATO = 'Achei muito intelectual';  // esse tem arte própria (o ratinho)
// selos com arte própria (foto + frase), no lugar do adesivo desenhado
const ARTE = {
  [RATO]: 'selo-rato.webp', 'Vou ter que reler': 'selo-reler.webp',
  'Depressão à vista': 'selo-depressao.webp', 'Vai te converter, terra seca': 'selo-terra-seca.webp',
  'Eu nunca fiz isso': 'selo-nunca-fiz.webp', 'Nunca seja como essa pessoa, filho': 'selo-nunca-seja.webp',
  'Não perturbe. Já sou perturbado o suficiente': 'selo-perturbado.webp', 'Você é uma máquina de vencer': 'selo-maquina.webp',
  'Um misto de revolta e tristeza': 'selo-misto.webp', 'Tô bem': 'selo-to-bem.webp', 'Absolute terror psicológico': 'selo-terror.webp',
  'Menino com crucifixo': 'selo-crucifixo.webp', 'Trágico': 'selo-tragico.webp', 'Tudo é importante': 'selo-tudo-importante.webp',
  'Homem chorando': 'selo-choro.webp', 'Livro mordido': 'selo-livro-mordido.webp',  // selos só com imagem
  'Quem é esse mesmo?': 'selo-quem-e-esse.webp', 'Essa é a pele de um assassino, Bella': 'selo-pele-assassino.webp',
  'Teoria da conspiração': 'selo-conspiracao.webp',  // selo só com imagem
  'Tamo aí na relatividade': 'selo-relatividade-2.webp', 'O terror do INSS tá confirmado': 'selo-inss.webp',
  'Encantada': 'selo-encantado.webp', 'Cinco estrelas': 'selo-cinco-estrelas.webp', 'Androide cansado': 'selo-androide.webp', 'A guerra nunca muda': 'selo-guerra.webp', 'Estou exausta': 'selo-exausta.webp'  // selos só com imagem
};
const ADESIVOS = {
  'A Arte da Guerra': ['Tudo friamente calculado', 'A guerra nunca muda'],
  'A Coragem de Envelhecer': ['Tamo aí na relatividade', 'Faz o favor fia', 'O terror do INSS tá confirmado'],
  'Drácula': ['Menino com crucifixo', 'Valamedeus', 'Essa é a pele de um assassino, Bella'],  // selo só com imagem, sem frase escrita
  'A Arte e a Bíblia': ['Vai te converter, terra seca', 'Não sufoque o artista', 'Encantada'],
  'A Cabeça do Santo': ['Brazuquinha', 'Não perturbe. Já sou perturbado o suficiente'],
  'A Cor que Caiu do Espaço': ['Socorro, mas continua', 'Absolute terror psicológico', 'Teoria da conspiração'],
  'A Desumanização': ['Amei e odiei, nessa ordem e ao mesmo tempo', 'Depressão à vista', 'Um misto de revolta e tristeza'],
  'A Estrada': ['Depressão à vista', 'Choro livre para todos os públicos', 'Tô bem'],
  'As Intermitências da Morte': ['Talvez a morte não tenha cara feia', 'Trágico'],
  'Até que Nada Mais Importe': ['Faltou me bater', 'Vai te converter, terra seca'],
  'Blade Runner': ['Odiava o filme, perdão', 'Androide cansado'],
  'Capitães da Areia': ['Um misto de revolta e tristeza', 'Homem chorando'],
  'Conversas sobre Política': ['Rubem, o professor que eu queria', 'Encantada'],
  'Diário do Subsolo': ['Marrapais', 'Nunca seja como essa pessoa, filho', 'Eu nunca fiz isso', '???'],
  'Dieta da Poesia': ['Gostosinho', 'Livro mordido'],
  'E Eu Não Sou uma Mulher?': ['Depressão à vista', 'Choro livre para todos os públicos', 'E que mulher!'],
  'E Não Sobrou Nenhum': ['Quem é esse mesmo?', 'Enfim, a hipocrisia', 'Teoria da conspiração'],
  'Em Guarda': ['Li com o Google aberto', 'Vou ter que reler', RATO],
  'Eu que Nunca Conheci os Homens': ['Mas porque????', 'Só mais um capítulo', 'Depressão à vista', 'Cinco estrelas'],
  'Guia Prático do Eneagrama': ['Diagnostiquei a família toda', 'Você é uma máquina de vencer'],
  'O Animal Social': ['Essa gente inventa cada coisa', 'Eu nunca fiz isso', 'Cinco estrelas'],
  'O Conto da Aia': ['Depressão à vista', 'Me irritou daqui'],
  'O Deus Pródigo': ['Faltou me bater', 'Vai te converter, terra seca'],
  'O Deus que Destrói Sonhos': ['É verdade esse bilete', 'Vai te converter, terra seca'],
  'Sapiens': ['Tampinha de Fallout fez todo sentido', RATO],
  'Sociedade do Cansaço': ['Li com o Google aberto', RATO, 'Estou exausta'],
  'Storytelling com Dados': ['Morte aos gráficos de pizza?', 'Tudo é importante'],
  'Vamos Comprar um Poeta': ['100% de aprovação', 'Encantada', 'Cinco estrelas'],
  'Duna': ['Tive que ler pra entender o filme', 'Quem é esse mesmo?']
};
// a cara de cada frase (forma e cor) sai da própria frase, então ela é igual no cartão e na cartela
// selos só de letras: cor e onde quebra a linha
const TIPO = { 'Me irritou daqui': ['#D4112E', ['Me irritou', 'daqui']], 'Faz o favor fia': ['#1A2FA0', ['Faz o', 'favor', 'fia']], 'Mas porque????': ['#F26122', ['Mas', 'porque????']], 'E que mulher!': ['#1A2FA0', ['E que', 'mulher!']], 'Tudo friamente calculado': ['#171719', ['Tudo', 'friamente', 'calculado']] };
const CORES = [['#C6F432', '#171719'], ['#1A2FA0', '#F2F2F0'], ['#D4112E', '#F2F2F0'], ['#CBA6F7', '#171719'], ['#F26122', '#171719'], ['#171719', '#C6F432'], ['#7DEBDD', '#171719'], ['#F76BAE', '#171719']];
const hash = t => [...t].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const COR = { 'Valamedeus': ['#D4112E', '#F2F2F0'] };
function visual(t) {
  if (ARTE[t]) return { f: 'img', t };
  if (t === 'Li com o Google aberto') return { f: 'busca', t };
  if (TIPO[t]) return { f: 'tipo', t, fg: TIPO[t][0] };  // só as letras, recortadas
  let h = hash(t), [bg, fg] = CORES[h % CORES.length], n = t.length;
  if (COR[t]) [bg, fg] = COR[t];  // cor escolhida por ela
  // estrela só cabe palavras curtas (até 7 letras); palavra longa vai para o oval, que cresce com o texto
  const longa = Math.max(...t.split(/\s+/).map(p => p.length)) > 7;
  const f = n <= 12 ? (longa ? 'oval' : ['estrela', 'oval'][h % 2]) : n <= 24 ? ['circulo', 'etiqueta', 'oval'][h % 3] : ['etiqueta', 'oval'][h % 2];
  return { f, t, bg, fg };
}
let nArco = 0;
function adesivoHTML(t) {
  const a = visual(t);
  let miolo;
  if (a.f === 'circulo') { const id = 'rl-arco' + (++nArco);
    miolo = `<div class="c"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><path id="${id}" d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0"/></defs><text><textPath href="#${id}" textLength="205" lengthAdjust="spacingAndGlyphs">${esc(t)} ★ </textPath></text><path class="estrelinha" d="M50 38l3.5 8.5 9 .6-7 5.8 2.3 8.8L50 56.8l-7.8 4.9 2.3-8.8-7-5.8 9-.6z"/></svg></div>`; }
  else if (a.f === 'tipo') miolo = `<div class="c">${TIPO[t][1].map(esc).join('<br>')}</div>`;
  // "Li com o Google aberto": barra parada (cobalto + lima), aprovada por ela em 22/12; sem animação
  else if (a.f === 'busca') miolo = `<div class="c" aria-hidden="true"><svg class="lupa" viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l5.5 5.5"/></svg><span>li com o <em>Google</em> aberto</span><i class="cursor"></i></div>`;
  else if (a.f === 'img') miolo = `<img src="imagens/${ARTE[t]}" alt="">`;
  else miolo = `<div class="c">${esc(t)}</div>`;
  return `<span class="ad ad-${a.f}" role="img" aria-label="Selo: ${esc(t)}" style="--bg:${a.bg || '#fff'};--fg:${a.fg || '#171719'}">${miolo}</span>`;
}
// cartela: TESTE 22/12 com todas as frases (antes: só as que juntam 2 livros ou mais); só livros que estão na roleta
const VIBES = (() => { const m = new Map();
  Object.entries(ADESIVOS).forEach(([titulo, fr]) => fr.forEach(t => { if (!m.has(t)) m.set(t, []); m.get(t).push(titulo); }));
  return [...m].map(([txt, livros]) => ({ txt, livros: livros.filter(x => LIVROS.some(l => l.titulo === x && l.porque)) }))
    .filter(v => v.livros.length >= 1).sort((a, b) => b.livros.length - a.livros.length); })();
const LUGAR = [{ rot: -7, k: 1, dy: 0 }, { rot: 6, k: .9, dy: 10 }, { rot: -4, k: .92, dy: -4 }];
const AJUSTES = { MAX_TEMAS: 3, MIN_CAPAS: 8, VOLTAS: 5, GIRO_MS: 4400, INCLINACAO: 16 };

const raiz = document.getElementById('roleta'); if (!raiz) return;
const $ = s => raiz.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const embaralha = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const livroPor = t => LIVROS.find(l => l.titulo === t);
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
  const todas = ADESIVOS[l.titulo] || [], vez = (todas.length > 3 ? embaralha(todas).slice(0, 3) : todas);
  // o ratinho, se o livro tiver, vem sempre primeiro: ele é a régua do estilo
  const ads = vez.includes(RATO) ? [RATO, ...vez.filter(t => t !== RATO)] : vez;
  const vibe = VIBES.find(v => todas.includes(v.txt) && v.livros.includes(l.titulo));
  rec.innerHTML = `<div class="rl-cartao"><img src="${l.capa}" alt="Capa de ${esc(l.titulo)}"><div><span class="rl-tema">${rotulo(l)}</span>` +
    `<h3>${esc(l.titulo)}</h3><p class="rl-autor">${esc(l.autor)}</p><p class="rl-est" aria-label="${l.nota} estrelas">${estrelas(l.nota)}</p>` +
    (l.sobre ? `<p class="rl-sobre">${esc(l.sobre)}</p>` : '') + `<p class="rl-porque${l.porque ? '' : ' prov'}">${l.porque ? esc(l.porque) : 'Aqui entra o meu porquê, em uma ou duas frases. (provisório)'}</p>` +
    (l.praQuem ? `<p class="rl-praquem"><b>Pra quem</b>${esc(l.praQuem)}</p>` : '') + `</div>` +
    `<div class="rl-pe">${ads.length ? `<div class="ad-camada">${ads.map(adesivoHTML).join('')}</div>` : ''}` +
    `<button type="button" class="rl-adesivo"><span>Quer mais livros pela vibe?</span><b>Clica aqui ↗</b></button></div></div>`;
  const cartao = rec.firstChild;
  cartao.querySelectorAll('.ad').forEach((el, i) => { const L = LUGAR[i];
    el.style.setProperty('--r', L.rot + 'deg'); el.style.setProperty('--k', L.k); el.style.top = L.dy + 'px'; el.style.zIndex = 3 - i; });
  cartao.querySelector('.rl-adesivo').addEventListener('click', () => abreCartela(vibe));
  requestAnimationFrame(() => requestAnimationFrame(() => {
    cartao.classList.add('on');
    cartao.querySelectorAll('.ad').forEach((el, i) => setTimeout(() => el.classList.add('bate'), 650 + i * 260));
    setTimeout(() => cartao.classList.add('colou'), 650 + ads.length * 260);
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
  `<div class="rl-folha">${VIBES.map((x, i) => `<button type="button" class="rl-cel" data-i="${i}" aria-pressed="false">${adesivoHTML(x.txt)}<span class="rl-conta">×${x.livros.length}</span></button>`).join('')}</div>` +
  `<div class="rl-livros" aria-live="polite"><p class="rl-vazio">Toque num selo para ver os livros dele.</p></div>`;
raiz.appendChild(cartela);
const folha = cartela.querySelector('.rl-folha'), lista = cartela.querySelector('.rl-livros');
function escolheSelo(i) {
  folha.querySelectorAll('.rl-cel').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
  folha.classList.add('tem');
  const x = VIBES[i];
  lista.innerHTML = `<p class="rl-sel-tit">${esc(x.txt)}</p><ul>${x.livros.map(livroPor).filter(Boolean).map((l, k) =>
    `<li style="animation-delay:${k * 70}ms"><img src="${l.capa}" alt=""><span><b>${esc(l.titulo)}</b>${esc(l.autor)}</span></li>`).join('')}</ul>`;
}
folha.addEventListener('click', e => { const b = e.target.closest('.rl-cel'); if (b) escolheSelo(+b.dataset.i); });
cartela.querySelector('.rl-fecha').addEventListener('click', () => cartela.close());
cartela.addEventListener('click', e => { if (e.target === cartela) cartela.close(); });
function abreCartela(sel) {
  if (typeof cartela.showModal === 'function') cartela.showModal(); else cartela.setAttribute('open', '');
  const i = VIBES.indexOf(sel);
  if (i >= 0) escolheSelo(i);
}
monta();
})();

