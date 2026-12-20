
(()=>{const data=[
  {"title": "A Arte e a Bíblia", "author": "Francis A. Schaeffer", "color": "#EBDCC6", "ink": "#D4112E", "cover": "imagens/capa-a-arte-e-a-biblia.jpg", "spine": null, "thickness": 12, "pages": 80, "spineAccent": "#D4112E", "formato": "Audiobook", "nota": 4.5, "comentario": "", "genero": "Teologia", "subgeneros": [], "resumo": "Francis Schaeffer parte de passagens bíblicas sobre o tabernáculo e o templo para perguntar que lugar a arte ocupa na vida cristã. Em dois ensaios, discute como apreciar e produzir arte sem exigir que toda obra tenha um tema religioso."},
  {"title": "A Desumanização", "author": "Valter Hugo Mãe", "color": "#F4F3EE", "ink": "#171719", "cover": "imagens/capa-a-desumanizacao-brasil.jpg", "spine": null, "thickness": 18, "pages": 194, "spineAccent": "#171719", "formato": "E-book", "nota": 4.0, "comentario": "", "genero": "Ficção literária", "subgeneros": [], "resumo": "Nos fiordes da Islândia, Halla perde a irmã gêmea e já não sabe bem quem é sem ela. Narrada pela menina, a história acompanha uma família que sofre a mesma perda sem conseguir compartilhá-la, numa paisagem que parece guardar tanto silêncio quanto as pessoas."},
  {"title": "A Lâmina Mais Cortante", "author": "Rebeca Sousa", "color": "#7C5390", "ink": "#EDB92E", "cover": "imagens/capa-a-lamina-mais-cortante.jpg", "spine": null, "thickness": 22, "pages": 272, "spineAccent": "#EDB92E", "formato": "Audiobook", "nota": 2.0, "comentario": "", "genero": "Fantasia", "subgeneros": [], "resumo": "Anelise Ward quer escrever para o teatro em Londres, mas uma peça a coloca em apuros. Um portal em seu quarto a leva a Endemör, reino sob o domínio de um rei cruel, onde a jovem escritora precisa enfrentar o medo de falhar longe dos palcos que conhece."},
  {"title": "Em Guarda", "author": "William Lane Craig", "color": "#2E3A7C", "ink": "#F2F2F0", "cover": "imagens/capa-07.jpg", "spine": null, "spineAccent": "#F2F2F0", "thickness": 25, "pages": 320, "formato": "Físico", "nota": 5.0, "comentario": "Cinco estrelas, mas denso: quero reler para absorver melhor.", "genero": "Teologia", "subgeneros": [], "resumo": "William Lane Craig apresenta argumentos para a existência de Deus e examina questões como a ressurreição de Jesus e o problema do sofrimento. Organizado como manual de apologética, o livro propõe maneiras de pensar e conversar sobre as razões da fé cristã."},
  {"title": "E Eu Não Sou uma Mulher?", "author": "Sojourner Truth", "color": "#D9877A", "ink": "#171719", "cover": "imagens/capa-e-eu-nao-sou-uma-mulher.jpg", "spine": null, "thickness": 18, "pages": 216, "spineAccent": "#171719", "formato": "Audiobook", "nota": 4.0, "comentario": "", "genero": "Biografia", "subgeneros": [], "resumo": "Sojourner Truth narra a Olive Gilbert sua vida sob a escravidão nos Estados Unidos, a conquista da liberdade e o papel da fé em sua trajetória. O relato também dá contexto à mulher que se tornaria uma voz pública na luta contra a escravidão e pelos direitos das mulheres."},
  {"title": "A Cor que Caiu do Espaço", "author": "H. P. Lovecraft", "color": "#2E2A63", "ink": "#F2F2F0", "cover": "imagens/capa-a-cor-que-caiu-do-espaco.jpg", "spine": null, "thickness": 12, "pages": 120, "spineAccent": "#F2F2F0", "formato": "Audiobook", "nota": 4.0, "comentario": "", "genero": "Terror", "subgeneros": [], "resumo": "Um meteorito cai na fazenda da família Gardner, perto de Arkham. A pedra intriga os cientistas, mas o pior começa depois: plantas e animais passam a se comportar de modo estranho, e uma cor que ninguém consegue descrever parece tomar conta do lugar."},
  {"title": "Sapiens", "author": "Yuval Noah Harari", "color": "#F0E8DD", "ink": "#D4112E", "cover": "imagens/capa-sapiens.jpg", "spine": null, "thickness": 34, "pages": 532, "spineAccent": "#D4112E", "formato": "E-book", "nota": 4.5, "comentario": "", "genero": "História", "subgeneros": [], "resumo": "Yuval Noah Harari acompanha a história do Homo sapiens pelas revoluções cognitiva, agrícola e científica. Nesse percurso, explora como crenças compartilhadas, do dinheiro às religiões, ajudaram desconhecidos a cooperar e a criar sociedades cada vez maiores."},
  {"title": "A Arte da Guerra", "author": "Sun Tzu", "color": "#D7261E", "ink": "#F2F2F0", "cover": "imagens/capa-a-arte-da-guerra.jpg", "spine": null, "thickness": 15, "pages": 132, "spineAccent": "#F2F2F0", "formato": "Audiobook", "nota": 4.0, "comentario": "", "genero": "Estratégia militar", "subgeneros": [], "resumo": "Neste tratado chinês de estratégia, atribuído a Sun Tzu, o resultado de um confronto depende tanto de preparação e informação quanto de força. O texto discute como avaliar as circunstâncias, adaptar decisões e alcançar objetivos sem prolongar o conflito."},
  {"title": "Capitães da Areia", "author": "Jorge Amado", "color": "#1E8BC6", "ink": "#F2F2F0", "cover": "imagens/capa-capitaes-da-areia.jpg", "spine": null, "thickness": 22, "pages": 288, "spineAccent": "#F2F2F0", "formato": "Audiobook", "nota": 3.5, "comentario": "", "genero": "Ficção literária", "subgeneros": [], "resumo": "Num trapiche abandonado em Salvador, Pedro Bala e outros meninos fazem do grupo uma forma de sobreviver às ruas e ao abandono. Jorge Amado acompanha seus afetos, rivalidades e sonhos, além da maneira como a cidade trata as crianças que deixa à margem."},
  {"title": "O Conto da Aia", "author": "Margaret Atwood", "color": "#F7F6F2", "ink": "#D4112E", "cover": "imagens/capa-o-conto-da-aia.jpg", "spine": null, "thickness": 25, "pages": 368, "spineAccent": "#D4112E", "formato": "E-book", "nota": 4.5, "comentario": "", "genero": "Ficção científica", "subgeneros": [], "resumo": "Em Gilead, um regime toma o controle da vida das mulheres e obriga as aias a gerar filhos para famílias poderosas. Uma delas, chamada Offred, narra seu cotidiano sob vigilância e se agarra às lembranças da vida que tinha antes."},
  {"title": "Diário do Subsolo", "author": "Fiódor Dostoiévski", "color": "#C97B87", "ink": "#171719", "cover": "imagens/capa-diario-do-subsolo.jpg", "spine": null, "thickness": 15, "pages": 151, "spineAccent": "#171719", "formato": "E-book", "nota": 4.0, "comentario": "Começou difícil e acabou num retrato brilhante das contradições humanas.", "genero": "Ficção literária", "subgeneros": [], "resumo": "Isolado em São Petersburgo, um ex-funcionário escreve sobre as contradições que não consegue resolver nem esconder. Entre um monólogo contra a ideia de que somos guiados pela razão e lembranças de juventude, ele revela o quanto deseja e sabota a companhia dos outros."},
  {"title": "A Cabeça do Santo", "author": "Socorro Acioli", "color": "#FFD500", "ink": "#171719", "cover": "imagens/capa-09.webp", "spine": null, "spineAccent": "#171719", "thickness": 18, "pages": 176, "formato": "E-book", "nota": 4.5, "comentario": "Realismo mágico prazeroso, com um final que pareceu solto.", "genero": "Ficção literária", "subgeneros": [], "resumo": "Para cumprir o último pedido da mãe, Samuel viaja a Candeia, no sertão do Ceará. Ele se abriga na cabeça oca de uma estátua de Santo Antônio e descobre que, lá dentro, consegue ouvir as orações de mulheres da cidade."},
  {"title": "Conversas sobre Política", "author": "Rubem Alves", "color": "#EBC9A0", "ink": "#171719", "cover": "imagens/capa-conversas-sobre-politica.jpg", "spine": null, "thickness": 15, "pages": 134, "spineAccent": "#171719", "formato": "Audiobook", "nota": 4.0, "comentario": "", "genero": "Política", "subgeneros": [], "resumo": "Em crônicas que recorrem a lembranças, histórias e parábolas, Rubem Alves conversa sobre poder, convivência e as promessas da política. Ele revê suas próprias desilusões sem abandonar a pergunta sobre o que ainda podemos mudar na vida em comum."},
  {"title": "Um Sopro de Vida", "author": "Clarice Lispector", "color": "#B6A39A", "ink": "#171719", "cover": "imagens/capa-04.jpg", "spine": null, "spineAccent": "#171719", "thickness": 18, "pages": 172, "formato": "E-book", "nota": 3.0, "comentario": "", "genero": "Ficção literária", "subgeneros": [], "resumo": "Um escritor inventa Ângela Pralini e logo se vê diante de uma personagem que não pensa como ele. As vozes dos dois se alternam em fragmentos, num livro que faz da própria escrita uma pergunta: até onde um autor pode controlar a vida que põe no papel?"},
  {"title": "Blade Runner", "author": "Philip K. Dick", "color": "#F6E98F", "ink": "#171719", "cover": "imagens/capa-blade-runner.jpg", "spine": null, "thickness": 22, "pages": 288, "spineAccent": "#171719", "formato": "Audiobook", "nota": 4.0, "comentario": "", "genero": "Ficção científica", "subgeneros": [], "resumo": "Na San Francisco devastada por uma guerra nuclear, o caçador de recompensas Rick Deckard recebe a missão de localizar androides quase indistinguíveis de pessoas. Num mundo em que até animais vivos são raros, reconhecer o que é humano se torna parte do problema."},
  {"title": "O Nariz", "author": "Nikolai Gógol", "color": "#F3EFE0", "ink": "#171719", "cover": "imagens/capa-o-nariz.jpg", "spine": null, "thickness": 15, "pages": 128, "spineAccent": "#171719", "formato": "E-book", "nota": 2.5, "comentario": "", "genero": "Ficção literária", "subgeneros": [], "resumo": "Kovaliov, um funcionário de São Petersburgo preocupado com sua posição social, acorda sem nariz. Quando o encontra circulando pela cidade como um homem de patente superior à sua, recuperar o próprio rosto vira uma disputa com as hierarquias mais absurdas da cidade."},
  {"title": "Vamos Comprar um Poeta", "author": "Afonso Cruz", "color": "#3296D2", "ink": "#F2F2F0", "cover": "imagens/capa-vamos-comprar-um-poeta.jpg", "spine": null, "thickness": 12, "pages": 96, "spineAccent": "#F2F2F0", "formato": "Audiobook", "nota": 5.0, "comentario": "", "genero": "Ficção literária", "subgeneros": [], "resumo": "Numa sociedade que mede até os afetos, uma menina convence o pai a comprar um poeta. A convivência com alguém que brinca com as palavras põe em xeque a ideia de que tudo, inclusive a arte, precisa dar lucro ou servir para alguma coisa."},
  {"title": "Eu que Nunca Conheci os Homens", "author": "Jacqueline Harpman", "color": "#F5E923", "ink": "#29166D", "cover": "imagens/capa-06.jpg", "spine": null, "spineAccent": "#29166D", "thickness": 18, "pages": 192, "formato": "Audiobook", "nota": 4.5, "comentario": "Solidão, ausência de respostas e um futuro que talvez não exista.", "genero": "Ficção científica", "subgeneros": [], "resumo": "Quarenta mulheres vivem numa jaula subterrânea vigiada por guardas que nunca falam. A mais jovem, que não se lembra de outra vida, tenta compreender as companheiras e imaginar o que a liberdade significaria para alguém que nunca a conheceu."},
  {"title": "Até que Nada Mais Importe", "author": "Luciano Subirá", "color": "#1FA8C9", "ink": "#171719", "cover": "imagens/capa-ate-que-nada-mais-importe.jpg", "spine": null, "thickness": 15, "pages": 157, "spineAccent": "#171719", "formato": "Audiobook", "nota": 4.0, "comentario": "", "genero": "Teologia", "subgeneros": [], "resumo": "Luciano Subirá questiona uma vida cristã medida por metas de jejum, campanhas ou quantidade de leituras bíblicas. Em vez de fazer mais para provar a própria dedicação, ele propõe examinar a motivação dessas práticas e dar prioridade à relação com Deus."},
  {"title": "Guia Prático do Eneagrama", "author": "Beatrice Chestnut e Urânio Paes", "color": "#F28C28", "ink": "#171719", "cover": "imagens/capa-guia-pratico-do-eneagrama.jpg", "spine": null, "thickness": 22, "pages": 288, "spineAccent": "#171719", "formato": "Audiobook", "nota": 4.5, "comentario": "", "genero": "Autoajuda", "subgeneros": [], "resumo": "Beatrice Chestnut e Urânio Paes apresentam os nove tipos do eneagrama e suas motivações. Com exercícios de auto-observação, o guia usa essa tipologia para ajudar o leitor a identificar padrões de comportamento e experimentar outras formas de reagir."},
  {"title": "Duna", "author": "Frank Herbert", "color": "#A68B6D", "ink": "#F2F2F0", "cover": "imagens/capa-duna.jpg", "spine": null, "thickness": 34, "pages": 680, "spineAccent": "#F2F2F0", "formato": "Audiobook", "nota": 4.5, "comentario": "", "genero": "Ficção científica", "subgeneros": [], "resumo": "Paul Atreides chega com sua família a Arrakis, planeta desértico que produz a especiaria mais valiosa do império. A disputa por esse recurso envolve o jovem herdeiro numa trama em que poder político, crenças e as condições de vida no deserto não se separam."},
  {"title": "Sociedade do Cansaço", "author": "Byung-Chul Han", "color": "#5C2483", "ink": "#F2F2F0", "cover": "imagens/capa-sociedade-do-cansaco.jpg", "spine": null, "thickness": 15, "pages": 132, "spineAccent": "#F2F2F0", "formato": "E-book", "nota": 3.5, "comentario": "Concordei com parte da crítica, mas a escrita me frustrou.", "genero": "Filosofia", "subgeneros": [], "resumo": "Byung-Chul Han descreve uma sociedade em que a cobrança já não precisa vir de fora: cada pessoa se pressiona a produzir mais e a superar os próprios limites. O ensaio relaciona essa lógica de desempenho ao esgotamento e à perda de tempo para contemplar."},
  {"title": "Dieta da Poesia", "author": "Afonso Cruz", "color": "#2E8F5E", "ink": "#F2F2F0", "cover": "imagens/capa-dieta-da-poesia.jpg", "spine": null, "thickness": 12, "pages": 96, "spineAccent": "#F2F2F0", "formato": "E-book", "nota": 3.5, "comentario": "", "genero": "Ficção literária", "subgeneros": [], "resumo": "Bazulaque costuma empilhar livros para alcançar os potes de comida. Depois de um acidente, ele começa a fazer o contrário: usa os potes para alcançar os livros. A troca muda seu apetite e, aos poucos, a maneira como presta atenção no mundo."},
  {"title": "A Estrada", "author": "Cormac McCarthy", "color": "#B0A6A1", "ink": "#171719", "cover": "imagens/capa-01.webp", "spine": null, "spineAccent": "#171719", "thickness": 18, "pages": 220, "formato": "E-book", "nota": 4.5, "comentario": "Leitura lenta para aproveitar a relação entre pai e filho em meio à catástrofe.", "genero": "Ficção literária", "subgeneros": [], "resumo": "Depois de uma catástrofe, um pai e seu filho atravessam uma paisagem coberta de cinzas rumo ao litoral. Enquanto procuram comida e abrigo, o pai tenta proteger o menino sem deixar que o medo decida sozinho como os dois devem tratar quem encontram."},
  {"title": "Storytelling com Dados", "author": "Cole Nussbaumer Knaflic", "color": "#F2F4F6", "ink": "#0B4F9C", "cover": "imagens/capa-02.webp", "spine": null, "spineAccent": "#0B4F9C", "thickness": 25, "pages": 304, "formato": "Físico", "nota": 5.0, "comentario": "", "genero": "Design", "subgeneros": [], "resumo": "Cole Nussbaumer Knaflic ensina a transformar dados em gráficos que respondem a uma pergunta clara. Com exemplos de antes e depois, mostra como escolher a visualização, retirar distrações, guiar o olhar e organizar a mensagem para um público específico."},
  {"title": "O Animal Social", "author": "Elliot Aronson e Joshua Aronson", "color": "#316879", "ink": "#F4A071", "cover": "imagens/capa-03.jpg", "spine": null, "spineAccent": "#F4A071", "thickness": 29, "pages": 504, "formato": "Audiobook", "nota": 5.0, "comentario": "", "genero": "Psicologia", "subgeneros": [], "resumo": "Elliot e Joshua Aronson usam experimentos e situações cotidianas para mostrar como outras pessoas influenciam o que pensamos e fazemos. O livro examina conformismo, persuasão, preconceito e os mecanismos com que justificamos nossas próprias escolhas."},
  {"title": "Drácula", "author": "Bram Stoker", "color": "#EFEFEF", "ink": "#171719", "cover": "imagens/capa-dracula.jpg", "spine": null, "thickness": 18, "pages": 168, "spineAccent": "#171719", "formato": "Audiobook", "nota": 4.0, "comentario": "", "genero": "Terror", "subgeneros": [], "resumo": "O advogado Jonathan Harker viaja à Transilvânia para tratar de negócios com o conde Drácula. A visita logo se torna inquietante, e cartas, diários e recortes de jornal reúnem pistas sobre a ameaça que sai do castelo e chega à Inglaterra."},
  {"title": "O Deus Pródigo", "author": "Timothy Keller", "color": "#E9E66D", "ink": "#171719", "cover": "imagens/capa-05.jpg", "spine": null, "spineAccent": "#171719", "thickness": 12, "pages": 112, "formato": "E-book", "nota": 5.0, "comentario": "", "genero": "Teologia", "subgeneros": [], "resumo": "Timothy Keller relê a parábola do filho pródigo olhando para os dois irmãos. Um se afasta de casa; o outro fica, mas trata a obediência como moeda de troca. A partir dos dois, Keller explora o que distingue a graça da tentativa de merecer o amor do pai."},
  {"title": "Fausto", "author": "Del Candeias", "color": "#FF8400", "ink": "#171719", "cover": "imagens/capa-fausto.jpg", "spine": null, "thickness": 15, "pages": 160, "spineAccent": "#171719", "formato": "Audiobook", "nota": 2.5, "comentario": "", "genero": "Fantasia", "subgeneros": [], "resumo": "Neste reconto juvenil da obra de Goethe, Fausto cresce conhecido por sua inteligência, mas o que sabe não o livra de uma sensação de vazio. É quando aparece Mefistófeles, um homem misterioso que promete oferecer justamente aquilo que o rapaz não consegue encontrar."},
  {"title": "A Coragem de Envelhecer", "author": "Becca Levy", "color": "#F7F7F5", "ink": "#171719", "cover": "imagens/capa-a-coragem-de-envelhecer.jpg", "spine": null, "thickness": 22, "pages": 272, "spineAccent": "#171719", "formato": "Audiobook", "nota": 4.0, "comentario": "", "genero": "Psicologia", "subgeneros": [], "resumo": "Becca Levy reúne pesquisas sobre como as crenças que cultivamos a respeito da velhice podem influenciar a saúde e a maneira de envelhecer. O livro examina de onde vêm esses estereótipos e propõe exercícios para reconhecer e rever preconceitos sobre a idade."},
  {"title": "O Deus que Destrói Sonhos", "author": "Rodrigo Bibo", "color": "#B3B3AF", "ink": "#171719", "cover": "imagens/capa-o-deus-que-destroi-sonhos.jpg", "spine": null, "thickness": 15, "pages": 158, "spineAccent": "#171719", "formato": "Audiobook", "nota": 4.5, "comentario": "", "genero": "Teologia", "subgeneros": [], "resumo": "Rodrigo Bibo questiona a ideia de que seguir a Deus é contar com sua aprovação para os nossos planos. A partir de histórias bíblicas, discute o que muda quando o discipulado nos leva a rever ambições e expectativas, em vez de apenas pedir que se realizem."},
  {"title": "As Intermitências da Morte", "author": "José Saramago", "color": "#E2E570", "ink": "#171719", "cover": "imagens/capa-as-intermitencias-da-morte.jpg", "spine": null, "thickness": 18, "pages": 220, "spineAccent": "#171719", "formato": "Audiobook", "nota": 4.5, "comentario": "", "genero": "Ficção literária", "subgeneros": [], "resumo": "Num país sem nome, as pessoas simplesmente param de morrer. O que parece motivo de festa logo põe famílias, hospitais, igrejas e funerárias diante de dilemas inesperados. Saramago usa essa reviravolta para perguntar como a morte organiza a vida que levamos."},
  {"title": "E Não Sobrou Nenhum", "author": "Agatha Christie", "color": "#C51D50", "ink": "#F2F2F0", "cover": "imagens/capa-08.jpg", "spine": null, "spineAccent": "#F2F2F0", "thickness": 25, "pages": 349, "formato": "E-book", "nota": 4.0, "comentario": "", "genero": "Romance policial", "subgeneros": [], "resumo": "Dez desconhecidos aceitam um convite para uma ilha isolada. O anfitrião não aparece, e uma gravação acusa cada um de um crime do passado. Quando um dos convidados morre, os sobreviventes começam a desconfiar de que o assassino está entre eles."}
];
// ===== Estante 3D =====
// data: [título, cor, cor do texto, (opcional) URL da foto da capa]
const row=document.getElementById('demoBooks');
const OPEN_RY=0, OPEN_RX=0;      // pose final (capa de frente, giro completo de 90°): manter igual ao CSS .is-active .b3d-book
const escapeHTML=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function getBookThickness(pages){
  if(pages<=120)return 12;
  if(pages<=160)return 15;
  if(pages<=220)return 18;
  if(pages<=300)return 22;
  if(pages<=380)return 25;
  if(pages<=520)return 29;
  return 34;
}

function editorialSpineTitle(title){
 if(title==="O Deus Pródigo")return "Deus Pródigo";
 return title.trim();
}
function hasLeadingArticle(title){
 return /^(A|O|As|Os|Um|Uma|Uns|Umas)\s+/i.test(title);
}
function withoutLeadingArticle(title){
 return title.replace(/^(A|O|As|Os|Um|Uma|Uns|Umas)\s+/i,"").trim();
}
function measureTextWidth(ctx,text,family,size,weight){
 ctx.font=weight+" "+size+"px \""+family+"\"";
 const width=ctx.measureText(text).width;
 return family==="Archivo"?width*1.25:width;
}
function balancedTwoLines(ctx,text,family,size,weight){
 const words=text.split(/\s+/);if(words.length<4)return null;
 let best=null;
 for(let cut=1;cut<words.length;cut++){
  const a=words.slice(0,cut).join(" "),b=words.slice(cut).join(" ");
  const wa=measureTextWidth(ctx,a,family,size,weight),wb=measureTextWidth(ctx,b,family,size,weight);
  const score=Math.max(wa,wb)+Math.abs(wa-wb)*.12;
  if(!best||score<best.score)best={lines:[a,b],score,maxWidth:Math.max(wa,wb)};
 }
 return best;
}
function fitSpineCandidate(label,height,thickness,forcedKind=null,baseOverride=null){
 const length=label.length;
 const kind=forcedKind||(length<=12?"short":length<=25?"medium":"long");
 const defaults={short:{family:"Archivo",weight:800,base:18,min:10.5},medium:{family:"Fraunces",weight:600,base:15,min:9.5},long:{family:"Space Grotesk",weight:500,base:12,min:8}};
 const cfg={...defaults[kind]};
 if(baseOverride)cfg.base=baseOverride;
 const ctx=document.createElement("canvas").getContext("2d");
 const availableLength=height*.88,availableAcross=thickness*.86;
 const oneWidth=measureTextWidth(ctx,label,cfg.family,cfg.base,cfg.weight);
 const oneSize=Math.min(cfg.base,cfg.base*availableLength/Math.max(1,oneWidth),availableAcross/1.08);
 let lines=[label],size=oneSize;
 if(kind==="long"&&thickness>=27){
  const two=balancedTwoLines(ctx,label,cfg.family,cfg.base,cfg.weight);
  if(two){
   const twoSize=Math.min(cfg.base,cfg.base*availableLength/Math.max(1,two.maxWidth),availableAcross/2.16);
   if(twoSize>oneSize+.4&&twoSize>=cfg.min){lines=two.lines;size=twoSize}
  }
 }
 return {kind,label,lines,size:Math.max(cfg.min,size),rawSize:size,min:cfg.min};
}
function fitSpineTypography(title,height,thickness){
 const label=editorialSpineTitle(title);
 const isAnimalSocial=title==="O Animal Social";
 const forcedKind=isAnimalSocial?"short":null;
 let fit=fitSpineCandidate(label,height,thickness,forcedKind,isAnimalSocial?20:null);
 // Só remove artigo quando o título completo realmente fica pequeno demais
 // e a redução gera um ganho perceptível de legibilidade.
 if(title!=="O Deus Pródigo"&&hasLeadingArticle(label)){
  const shorter=withoutLeadingArticle(label);
  const alternative=fitSpineCandidate(shorter,height,thickness,forcedKind,isAnimalSocial?20:null);
  if(fit.rawSize<fit.min+.75&&alternative.size>=alternative.min&&alternative.size>fit.size+1.25)fit=alternative;
 }
 return fit;
}
const items=[]; let active=null;
const baseThicknessTotal=data.reduce((sum,book)=>sum+getBookThickness(book.pages),0);
function getDisplayThicknessScale(){
  if(window.matchMedia('(max-width:700px)').matches)return 1.5;
  return Math.min(2.2,(window.innerWidth*.82)/baseThicknessTotal);
}
function applyDisplayThicknessScale(){
  const scale=getDisplayThicknessScale();
  items.forEach(item=>{
    const t=Math.max(1,Math.round(item.baseThickness*scale));
    item.slot.style.setProperty('--t',t+'px');
    item.slot.style.setProperty('--open',(item.width+6)+'px');
  });
}

function seededRandom(seed){
  let state=seed>>>0;
  return ()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
}
// Sete grupos de 2 a 4 alturas próximas, separados por destaques altos e baixos.
// A semente fixa mantém a mesma composição em todos os carregamentos.
function buildHeightRatios(){
  const random=seededRandom(20261214);
  const groupSizes=[4,4,4,4,4,4,3];
  const highlights=[
    {min:.95,max:1},{min:.62,max:.70},
    {min:.95,max:1},{min:.62,max:.70},
    {min:.95,max:1},{min:.62,max:.70}
  ];
  const ratios=[];
  groupSizes.forEach((size,groupIndex)=>{
    const center=.765+random()*.14;
    const sorted=Array.from({length:size},()=>Math.max(.75,Math.min(.92,center+(random()-.5)*.028))).sort((a,b)=>a-b);
    let group;
    if(groupIndex===6) group=[sorted[2],sorted[0],sorted[1]];
    else if(groupIndex%2===0) group=[sorted[3],sorted[0],sorted[2],sorted[1]];
    else group=[sorted[0],sorted[3],sorted[1],sorted[2]];
    ratios.push(...group);
    if(groupIndex<highlights.length){
      const highlight=highlights[groupIndex];
      ratios.push(highlight.min+random()*(highlight.max-highlight.min));
    }
  });
  return ratios;
}
const heightRatios=buildHeightRatios();
function buildTiltPlan(books,ratios){
  const random=seededRandom(20261215);
  const candidates=[];
  books.forEach((book,index)=>{
    if(index===0||index===books.length-1)return;
    const thickness=getBookThickness(book.pages||0);
    if((book.pages||0)<168||thickness<18||ratios[index]<.72||ratios[index]>.94)return;
    const leftDrop=ratios[index]-ratios[index-1];
    const rightDrop=ratios[index]-ratios[index+1];
    const drop=Math.max(leftDrop,rightDrop);
    if(drop<.008)return;
    candidates.push({index,side:leftDrop>=rightDrop?'left':'right',drop,random:random()});
  });
  const selected=[];
  [[1,10],[11,21],[22,31]].forEach(([start,end])=>{
    const options=candidates.filter(c=>c.index>=start&&c.index<=end&&!selected.some(s=>Math.abs(s.index-c.index)<=1));
    options.sort((a,b)=>b.drop-a.drop||a.random-b.random);
    if(options.length)selected.push(options[0]);
  });
  candidates.sort((a,b)=>b.drop-a.drop||a.random-b.random);
  candidates.forEach(candidate=>{
    if(selected.length>=3)return;
    if(!selected.some(s=>Math.abs(s.index-candidate.index)<=1)&&!selected.includes(candidate))selected.push(candidate);
  });
  const plan=new Map();
  selected.slice(0,3).forEach(item=>plan.set(item.index,{side:item.side,angle:4+random()*5}));
  return plan;
}
const tiltPlan=buildTiltPlan(data,heightRatios);
function getShelfScale(){
  const scale=parseFloat(getComputedStyle(row).getPropertyValue('--k'));
  return Number.isFinite(scale)&&scale>0?scale:1;
}
function getMaxBookHeight(){
  const shelfHeight=row.getBoundingClientRect().height||340;
  return shelfHeight/getShelfScale()*.9;
}
// Reserva o espaço ocupado pela lombada inclinada na altura do vizinho mais baixo.
// A folga é calculada para cada largura de tela, sem alterar as espessuras.
function applyTiltClearances(){
  const k=getShelfScale();
  const mobile=window.matchMedia('(max-width:700px)').matches;
  const rowGap=parseFloat(getComputedStyle(row).columnGap)||3;
  tiltPlan.forEach((tilt,index)=>{
    const item=items[index];
    const neighbor=items[index+(tilt.side==='right'?1:-1)];
    if(!item||!neighbor)return;
    const angle=Math.min(tilt.angle,mobile?5:9)*Math.PI/180;
    const reach=neighbor.height*k*Math.tan(angle);
    const clearance=Math.max(0,Math.ceil(reach+3-rowGap));
    item.slot.style.setProperty('--tilt-clearance',clearance+'px');
  });
}
function applyShelfHeightScale(){
  const maxHeight=getMaxBookHeight();
  items.forEach(item=>{
    const h=Math.round(maxHeight*item.heightRatio);
    const w=Math.round(h*.66);
    item.height=h;item.width=w;
    item.slot.style.setProperty('--h',h+'px');
    item.slot.style.setProperty('--w',w+'px');
    item.slot.style.setProperty('--open',(w+6)+'px');
  });
}

data.forEach(({title,author,color,ink,spineAccent,cover:coverUrl,spine:spineUrl,pages,formato,nota,comentario,genero,subgeneros,resumo},i)=>{
  // A proporção entre livros continua baseada nas páginas; a escala de exibição
  // amplia o conjunto para ocupar melhor a largura disponível na tela.
  const baseThickness=getBookThickness(pages), h=Math.round(getMaxBookHeight()*heightRatios[i]), w=Math.round(h*.66);
  const t=Math.round(baseThickness*getDisplayThicknessScale());
  const a=OPEN_RY*Math.PI/180;
  const open=Math.ceil(w*Math.cos(a)+t*Math.sin(a))+6;
  const slot=document.createElement('button');
  slot.type='button'; slot.className='b3d-slot'; slot.dataset.formato=formato||''; slot._ficha={title,author,formato,nota,comentario,genero,subgeneros,resumo};
  const spineFit=fitSpineTypography(title,h,t);
  slot.style.cssText=`--t:${t}px;--h:${h}px;--w:${w}px;--open:${open}px;--color:${color};--ink:${ink};--spine-accent:${spineAccent||ink}`;
  const tilt=tiltPlan.get(i);
  if(tilt){
    slot.classList.add('is-tilted','tilt-'+tilt.side);
    slot.style.setProperty('--tilt',(tilt.side==='right'?tilt.angle:-tilt.angle).toFixed(2)+'deg');
    // O canto inferior do lado da queda fica apoiado na linha de base.
    slot.style.setProperty('--tilt-origin',tilt.side==='right'?'right bottom':'left bottom');
  }
  if(spineUrl) slot.style.setProperty('--spine-img',`url("${spineUrl}")`);
  slot.setAttribute('aria-label','Selecionar '+title); slot.setAttribute('aria-pressed','false');
  slot.innerHTML=`<span class="b3d-scene"><span class="b3d-book">
    <span class="b3d-face b3d-back"></span>
    <span class="b3d-face b3d-bottom"></span>
    <span class="b3d-face b3d-fore"></span>
    <span class="b3d-face b3d-top"></span>
    <span class="b3d-face b3d-spine spine-${spineFit.kind}${spineUrl?' has-image':''}"><span class="spine-title">${spineFit.lines.map(line=>'<span>'+escapeHTML(line)+'</span>').join('')}</span></span>
    <span class="b3d-face b3d-cover${coverUrl?' has-image':''}">${coverUrl?`<img class="b3d-cover-image" src="${escapeHTML(coverUrl)}" alt="" aria-hidden="true" draggable="false">`:''}<strong>${escapeHTML(title)}</strong><small class="b3d-author">${escapeHTML(author)}</small></span>
  </span></span>`;
  slot.querySelector('.spine-title').style.setProperty('--spine-fit-size',spineFit.size.toFixed(2)+'px');
  row.appendChild(slot);
  const item={slot,book:slot.querySelector('.b3d-book'),spine:slot.querySelector('.b3d-spine'),spineTitle:slot.querySelector('.spine-title'),title,height:h,heightRatio:heightRatios[i],baseThickness,width:w};
  items.push(item); slot.onclick=()=>select(item);
});
applyShelfHeightScale();
applyDisplayThicknessScale();
applyTiltClearances();
function updateSpineTypography(){
  const scale=getDisplayThicknessScale();
  items.forEach(item=>{
    const fit=fitSpineTypography(item.title,item.height,item.baseThickness*scale);
    item.spine.classList.remove('spine-short','spine-medium','spine-long');
    item.spine.classList.add('spine-'+fit.kind);
    item.spineTitle.innerHTML=fit.lines.map(line=>'<span>'+escapeHTML(line)+'</span>').join('');
    item.spineTitle.style.setProperty('--spine-fit-size',fit.size.toFixed(2)+'px');
  });
}
document.fonts.ready.then(updateSpineTypography);
window.addEventListener('resize',()=>{applyShelfHeightScale();applyDisplayThicknessScale();applyTiltClearances();updateSpineTypography()},{passive:true});
function clearScrub(){items.forEach(i=>{i.slot.classList.remove('is-scrubbing');i.book.style.removeProperty('--ry');i.book.style.removeProperty('--rx')})}
// Nas pontas da estante, o livro aberto pode passar da borda da janela.
// Mede onde ele vai terminar (sem animação), volta ao estado anterior e
// desloca a fileira inteira para o lado contrário, junto com a abertura.
const shelfViewport=row.closest('.hero-shelf-viewport')||row.parentElement;
function keepActiveInView(previous){
  if(window.matchMedia('(max-width:700px)').matches){row.style.transform='';return}
  if(!active){row.style.transform='translateX(0px)';return}
  const current=row.style.transform;
  row.classList.add('is-measuring');
  row.style.transform='none';
  void row.offsetWidth;
  const r=active.slot.getBoundingClientRect(),v=shelfViewport.getBoundingClientRect();
  const pad=Math.max(12,v.width*.015);
  let shift=0;
  const extra=parseFloat(getComputedStyle(active.slot).getPropertyValue('--lado-extra'))||0; // espaço reservado à direita do livro aberto
  if(r.left<v.left+pad)shift=v.left+pad-r.left;
  else if(r.right+extra>v.right-pad)shift=Math.max(v.right-pad-r.right-extra,v.left+pad-r.left);
  // volta ao estado de antes (sem animação) para a transição partir dele
  items.forEach(i=>{const on=i===previous;i.slot.classList.toggle('is-active',on)});
  row.style.transform=current;
  void row.offsetWidth;
  row.classList.remove('is-measuring');
  void row.offsetWidth;
  items.forEach(i=>i.slot.classList.toggle('is-active',i===active));
  row.style.transform='translateX('+Math.round(shift)+'px)';
}
window.addEventListener('resize',()=>{if(active)keepActiveInView(active);else row.style.transform=''},{passive:true});
// ficha da leitura selecionada: embaixo do livro, alinhada à borda esquerda da capa
// (perto da borda direita da estante, alinha à borda direita da capa)
const ficha=document.getElementById('bookSelection'),fichaCard=ficha&&ficha.querySelector('.ficha-estante__card');
let fichaTimer=0;
function posicionaFicha(){
  if(!ficha||!active)return;
  const r=active.slot.getBoundingClientRect(),fr=ficha.getBoundingClientRect(),w=fichaCard.offsetWidth;
  let x=r.left-fr.left;
  if(x+w>fr.width)x=Math.max(0,r.right-fr.left-w);
  fichaCard.style.left=Math.round(Math.max(0,x))+'px';
}
function mostraFicha(){
  if(!ficha)return;
  clearTimeout(fichaTimer);ficha.classList.remove('on');
  if(!active){fichaCard.innerHTML='';return}
  const d=active.slot._ficha,sub=(d.subgeneros||[]).filter(Boolean);
  // acervo: só o que é do livro (autor, gênero, subgêneros, resumo). Nota e comentário ficam no mês a mês.
  fichaCard.innerHTML='<h3 class="fe-titulo">'+escapeHTML(d.title)+'</h3><p class="fe-autor">'+escapeHTML(d.author)+'</p>'+
    (d.genero?'<p class="fe-genero"><b>'+escapeHTML(d.genero)+'</b>'+sub.map(x=>'<span>'+escapeHTML(x)+'</span>').join('')+'</p>':'')+
    (d.resumo?'<p class="fe-resumo">'+escapeHTML(d.resumo)+'</p>':'');
  // espera a estante terminar de abrir o livro para alinhar
  fichaTimer=setTimeout(()=>{posicionaFicha();ficha.classList.add('on')},matchMedia('(prefers-reduced-motion: reduce)').matches?0:820);
}
window.addEventListener('resize',posicionaFicha,{passive:true});
document.querySelectorAll('.estante-filtro button').forEach(bt=>bt.addEventListener('click',()=>{
  // clicar de novo no formato que já está selecionado limpa o filtro (volta para os 33)
  const limpa=bt.dataset.formato&&bt.getAttribute('aria-pressed')==='true';
  const alvo=limpa?document.querySelector('.estante-filtro button[data-formato=""]'):bt;
  const f=alvo.dataset.formato;
  document.querySelectorAll('.estante-filtro button').forEach(x=>x.setAttribute('aria-pressed',String(x===alvo)));
  items.forEach(i=>i.slot.classList.toggle('is-apagado',!!f&&i.slot.dataset.formato!==f));
}));
// passar o mouse num formato do placar dá uma prévia na estante, sem filtrar de verdade
document.querySelectorAll('.conta-lista button').forEach(bt=>{
  const row=document.getElementById('demoBooks');
  bt.addEventListener('mouseenter',()=>{if(row&&!row.querySelector('.is-apagado'))row.dataset.previa=bt.dataset.formato});
  bt.addEventListener('mouseleave',()=>{if(row)delete row.dataset.previa});
  bt.addEventListener('click',()=>{if(row)delete row.dataset.previa});
});
function select(item){
  clearScrub();
  const previous=active;
  active=(active===item)?null:item;               // clicar no aberto fecha; clicar em outro troca
  const applyState=a=>items.forEach(i=>{const on=i===a;i.slot.classList.toggle('is-active',on);i.slot.setAttribute('aria-pressed',String(on))});
  applyState(active);
  keepActiveInView(previous);
  
  mostraFicha();
  if(active && window.matchMedia('(max-width:700px)').matches){
    active.slot.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
    // no celular, depois que o livro termina de abrir, empurra a fileira para a capa caber inteira na tela
    clearTimeout(empurraTimer);
    const alvo=active;
    empurraTimer=setTimeout(()=>{if(active===alvo)empurraParaDentro(alvo)},matchMedia('(prefers-reduced-motion: reduce)').matches?0:850);
  }
}
let empurraTimer=0;
function empurraParaDentro(item){
  // quem rola é o primeiro contêiner acima do livro que tem rolagem lateral
  let sc=item.slot.parentElement;
  while(sc&&sc!==document.body&&!(sc.scrollWidth>sc.clientWidth+1&&/auto|scroll/.test(getComputedStyle(sc).overflowX)))sc=sc.parentElement;
  if(!sc||sc===document.body)return;
  const r=item.slot.getBoundingClientRect(),v=sc.getBoundingClientRect(),pad=14;
  const extra=parseFloat(getComputedStyle(item.slot).getPropertyValue('--lado-extra'))||0;
  let dx=0;
  if(r.right+extra>v.right-pad)dx=r.right+extra-(v.right-pad);
  if(r.left-dx<v.left+pad)dx=r.left-(v.left+pad);
  if(Math.abs(dx)>2){sc.scrollBy({left:dx,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});setTimeout(posicionaFicha,450)}
}
})();
