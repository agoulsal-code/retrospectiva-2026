/* Cartão mensal de leituras — adaptação do protótipo Claude */
(function(){
  const MESES=[
    {nome:"Janeiro",curto:"jan"},{nome:"Fevereiro",curto:"fev"},{nome:"Março",curto:"mar"},
    {nome:"Abril",curto:"abr"},{nome:"Maio",curto:"mai"},{nome:"Junho",curto:"jun"},
    {nome:"Julho",curto:"jul"},{nome:"Agosto",curto:"ago"},{nome:"Setembro",curto:"set"},
    {nome:"Outubro",curto:"out"},{nome:"Novembro",curto:"nov"},{nome:"Dezembro",curto:"dez"}
  ];
  // cor da etiqueta = grupo do gráfico de gêneros; texto da etiqueta = gênero principal do livro
  const GRUPOS={
    "Ficção literária":"#D4112E",
    "Ficção científica":"#1A2FA0",
    "Terror, fantasia e mistério":"#3A1C12",
    "Humanidades":"#F26122",
    "Teologia":"#C6F432",
    "Métodos e estratégias":"#CBA6F7"
  };
  const GRUPO_DO_GENERO={"Ficção literária": "Ficção literária", "Ficção científica": "Ficção científica", "Terror": "Terror, fantasia e mistério", "Fantasia": "Terror, fantasia e mistério", "Romance policial": "Terror, fantasia e mistério", "Teologia": "Teologia", "História": "Humanidades", "Biografia": "Humanidades", "Política": "Humanidades", "Filosofia": "Humanidades", "Psicologia": "Humanidades", "Autoajuda": "Métodos e estratégias", "Design": "Métodos e estratégias", "Estratégia militar": "Métodos e estratégias"};
  const CORES={};Object.keys(GRUPO_DO_GENERO).forEach(g=>{CORES[g]=GRUPOS[GRUPO_DO_GENERO[g]]});
  const LIVROS=[
    {mes:0,titulo:"E Não Sobrou Nenhum",autor:"Agatha Christie",nota:4,formato:"E-book",categoria:"Romance policial",capa:"imagens/capa-08.jpg",opiniao:"Demorei a me situar entre tantos personagens, mas depois a história engrenou e eu quis descobrir quem estava por trás de tudo. O mais interessante pra mim foi pensar na fragilidade e hipocrisia da justiça humana na história."},
    {mes:0,titulo:"Sociedade do Cansaço",autor:"Byung-Chul Han",nota:3.5,formato:"E-book",categoria:"Filosofia",capa:"imagens/capa-sociedade-do-cansaco.jpg",opiniao:"Concordei com a crítica à cobrança por produzir cada vez mais, e principalmente sobre a necessidade e ausência contemporânea da contemplação, mas achei a escrita difícil sem necessidade."},
    {mes:0,titulo:"A Cabeça do Santo",autor:"Socorro Acioli",nota:4.5,formato:"E-book",categoria:"Ficção literária",capa:"imagens/capa-09.webp",opiniao:"Foi uma grata surpresa. Ri, quis acompanhar as esquisitices de Candeia e adorei pescar referências e piadas brasileiras que talvez passassem batido numa história de fora. O final me pareceu meio mal amarrado, mas fiquei com vontade de ler mais Socorro Acioli."},
    {mes:1,titulo:"Diário do Subsolo",autor:"Fiódor Dostoiévski",nota:4,formato:"E-book",categoria:"Ficção literária",capa:"imagens/capa-diario-do-subsolo.jpg",opiniao:"Achei o começo confuso e passei boa parte da leitura com raiva do protagonista. Só depois, pensando também em O Animal Social, caiu a ficha de como o livro deixa explícita a distância entre aquilo que afirmamos pra nós mesmos e o que realmente fazemos."},
    {mes:3,titulo:"Em Guarda",autor:"William Lane Craig",nota:5,formato:"Físico",categoria:"Teologia",capa:"imagens/capa-07.jpg",opiniao:"Eu queria entender melhor as razões da minha fé e foi com esse livro que conheci a apologética pelo nome. Precisei parar e pesquisar vários conceitos. Mesmo assim, fiquei com vontade de reler, porque é o tipo de coisa que não dá pra absorver de uma vez."},
    {mes:4,titulo:"O Conto da Aia",autor:"Margaret Atwood",nota:4.5,formato:"E-book",categoria:"Ficção científica",capa:"imagens/capa-o-conto-da-aia.jpg",opiniao:"Eu já conhecia a série, então minhas impressões das duas versões se misturam um pouco. O que mais me marcou foi perceber como direitos que parecem garantidos podem ser tirados e como mesmo coisas boas podem ser distorcidas pelo interesse humano pra justificar hediondidades."},
    {mes:4,titulo:"Duna",autor:"Frank Herbert",nota:4.5,formato:"Audiobook",categoria:"Ficção científica",capa:"imagens/capa-duna.jpg",opiniao:"Achei Duna complexo no melhor sentido. Mesmo em outro planeta, a disputa pelo poder e a exploração dos recursos naturais parecem muito reais. Mas o que mais ficou comigo foi o Paul: ele entende por que tanta gente vê nele um salvador e tenta lidar com isso pra proteger os seus, sem parecer acreditar em si mesmo do jeito que essas pessoas acreditam nele. Terminei ainda pensando nisso. Talvez os próximos livros me façam ver algumas coisas de outro jeito."},
    {mes:4,titulo:"As Intermitências da Morte",autor:"José Saramago",nota:4.5,formato:"Audiobook",categoria:"Ficção literária",capa:"imagens/capa-as-intermitencias-da-morte.jpg",opiniao:"Depois de gostar tanto de Ensaio sobre a Cegueira, estranhei o começo deste. Parecia mais um relato do que acontecia no país, e senti falta de acompanhar alguém de perto. Mas achei genial como Saramago imagina, com toda a lógica, o que aconteceria com o governo, o trabalho e as famílias se ninguém mais morresse. Quando a própria Morte virou personagem então, a leitura me prendeu de vez."},
    {mes:5,titulo:"Guia Prático do Eneagrama",autor:"Beatrice Chestnut e Urânio Paes",nota:4.5,formato:"Audiobook",categoria:"Autoajuda",capa:"imagens/capa-guia-pratico-do-eneagrama.jpg",opiniao:"Fazia tempo que eu queria entender melhor o eneagrama. Alternei entre o e-book e o audiobook e fui me reconhecendo em algumas dificuldades, além de pensar nas pessoas à minha volta. Até me lembrou A Arte da Guerra: por caminhos diferentes, os dois me fizeram pensar no valor de conhecer a si mesma e aos outros."},
    {mes:5,titulo:"O Deus que Destrói Sonhos",autor:"Rodrigo Bibo",nota:4.5,formato:"Audiobook",categoria:"Teologia",capa:"imagens/capa-o-deus-que-destroi-sonhos.jpg",opiniao:"Achei a linguagem clara e a leitura bem tranquila, apesar da provocação do título. Pra mim, o livro confronta a ideia de que Deus nos deve alguma coisa quando o obedecemos. O ponto que mais me interessa é justamente deixar de pensar na fé como barganha e buscar conhecer melhor quem Deus é."},
    {mes:6,titulo:"Sapiens",autor:"Yuval Noah Harari",nota:4.5,formato:"E-book",categoria:"História",capa:"imagens/capa-sapiens.jpg",opiniao:"Aprendi muito, principalmente sobre a evolução da humanidade e como o dinheiro depende de uma crença coletiva. Até as tampinhas de Fallout ganharam outro sentido pra mim. Em alguns trechos, porém, achei que o autor apresentava certas hipóteses com mais segurança do que deveria. É um livro muito bom, que me trouxe novos conhecimentos e reflexões, embora eu discorde de algumas das suas conclusões."},
    {mes:6,titulo:"A Arte da Guerra",autor:"Sun Tzu",nota:4,formato:"Audiobook",categoria:"Estratégia militar",capa:"imagens/capa-a-arte-da-guerra.jpg",opiniao:"Ouvi esperando um tratado distante da minha realidade e achei bem mais acessível do que imaginava. O que ficou pra mim é simples: antes de decidir como agir, vale conhecer a si mesma, o outro e as circunstâncias."},
    {mes:6,titulo:"Até que Nada Mais Importe",autor:"Luciano Subirá",nota:4,formato:"Audiobook",categoria:"Teologia",capa:"imagens/capa-ate-que-nada-mais-importe.jpg",opiniao:"Esse livro foi um tapão na cara. Fiquei pensando em como é fácil dizer que Deus vem primeiro e como é difícil viver isso. O que mais me pegou foi ver o próprio autor, um pastor que eu admiro, admitir que até uma vida cheia de serviço pode deixar outras coisas ocuparem esse lugar. Terminei sem saber direito como viver isso, mas sem conseguir ignorar a pergunta."},
    {mes:6,titulo:"Capitães da Areia",autor:"Jorge Amado",nota:3.5,formato:"Audiobook",categoria:"Ficção literária",capa:"imagens/capa-capitaes-da-areia.jpg",opiniao:"Senti compaixão pelo abandono dos meninos e revolta com a violência que eles também praticam. Foi desconfortável, mas me fez pensar em como entender o contexto de alguém sem apagar a responsabilidade pelo que essa pessoa faz. É um livro que te faz enxergar como as pessoas não são preto no branco."},
    {mes:7,titulo:"Fausto",autor:"Del Candeias",nota:2.5,formato:"Audiobook",categoria:"Fantasia",capa:"imagens/capa-fausto.jpg",opiniao:"Gostei da premissa: um jovem brilhante que conquista um monte de coisas e, mesmo assim, continua insatisfeito. O começo me prendeu, mas, da metade pro fim, achei que a história ficou mais rasa do que eu esperava. Queria que ela explorasse melhor esse vazio que nem as conquistas resolvem. O reconto me decepcionou, mas ainda tenho vontade de ler o original do Goethe."},
    {mes:7,titulo:"Vamos Comprar um Poeta",autor:"Afonso Cruz",nota:5,formato:"Audiobook",categoria:"Ficção literária",capa:"imagens/capa-vamos-comprar-um-poeta.jpg",opiniao:"Ouvi quase inteiro fazendo faxina e amei do começo ao fim. As mensurações dos sentimentos mais abstratos me pegou. Me lembrou A Arte e a Bíblia: por caminhos bem diferentes, os dois me fizeram pensar no valor da arte quando ela não precisa existir apenas para ser útil."},
    {mes:7,titulo:"A Coragem de Envelhecer",autor:"Becca Levy",nota:4,formato:"Audiobook",categoria:"Psicologia",capa:"imagens/capa-a-coragem-de-envelhecer.jpg",opiniao:"Eu já tinha me interessado por longevidade num documentário sobre as zonas azuis. O que mais me marcou no livro foi pensar em quanta coisa a gente pode deixar de tentar por ouvir que já passou da idade. Os exemplos me fizeram refletir em como ideias pré-concebidas nos afetam, e no que eu espero da velhice."},
    {mes:7,titulo:"Eu que Nunca Conheci os Homens",autor:"Jacqueline Harpman",nota:4.5,formato:"Audiobook",categoria:"Ficção científica",capa:"imagens/capa-06.jpg",opiniao:"O mistério me prendeu e eu terminei querendo muito mais respostas. Depois pensei que talvez a ideia fosse justamente me deixar na mesma posição das personagens. Fiquei pensando em liberdade, vínculos e no que dá sentido à vida quando tão pouca coisa faz sentido."},
    {mes:8,titulo:"O Deus Pródigo",autor:"Timothy Keller",nota:5,formato:"E-book",categoria:"Teologia",capa:"imagens/capa-05.jpg",opiniao:"Eu já conhecia a parábola, mas nunca tinha olhado tanto pro irmão mais velho. Me fez pensar em como estar na igreja há anos não te isenta de tratar a relação com Deus como uma relação de troca, sem conhecer o verdadeiro amor dEle."},
    {mes:8,titulo:"E Eu Não Sou uma Mulher?",autor:"Sojourner Truth",nota:4,formato:"Audiobook",categoria:"Biografia",capa:"imagens/capa-e-eu-nao-sou-uma-mulher.jpg",opiniao:"Eu queria conhecer Sojourner Truth havia tempo. O mais precioso foi ouvir a história dela na voz dela e perceber como interpretava a própria fé em meio a tantas dificuldades. Fiquei com vontade de ler mais sobre os discursos e a atuação pública dela."},
    {mes:8,titulo:"A Cor que Caiu do Espaço",autor:"H. P. Lovecraft",nota:4,formato:"Audiobook",categoria:"Terror",capa:"imagens/capa-a-cor-que-caiu-do-espaco.jpg",opiniao:"Foi meu primeiro contato com o terror cósmico e eu não esperava gostar tanto. O objeto do medo ser algo que não se pode descrever direito é um link que pra mim fez todo o sentido. Em vez de me afastar, esse desconforto fez minha imaginação trabalhar e me prendeu à história."},
    {mes:8,titulo:"Blade Runner",autor:"Philip K. Dick",nota:4,formato:"Audiobook",categoria:"Ficção científica",capa:"imagens/capa-blade-runner.jpg",opiniao:"Eu não gostava do filme e o audiobook acabou sendo uma surpresa boa. O que ficou foi a reflexão sobre o papel das conexões humanas para nós e o que a empatia tem a dizer a nosso respeito. Fiquei pensando até que nível as máquinas ainda vão conseguir chegar."},
    {mes:8,titulo:"O Nariz",autor:"Nikolai Gógol",nota:2.5,formato:"E-book",categoria:"Ficção literária",capa:"imagens/capa-o-nariz.jpg",opiniao:"A capa e a sinopse me fizeram esperar uma coisa bem mais engraçada. Entendi a sátira ao ego e à importância que a gente dá a status, mas o humor não funcionou pra mim. Demorei a terminar mesmo sendo curto."},
    {mes:9,titulo:"Storytelling com Dados",autor:"Cole Nussbaumer Knaflic",nota:5,formato:"Físico",categoria:"Design",capa:"imagens/capa-02.webp",opiniao:"Pra mim, é livro de ter por perto. Já voltei ao exemplar físico pra rever os exemplos. Gosto de como a autora refaz gráficos passo a passo e mostra como os dados podem ajudar alguém a entender o que importa e tomar uma decisão."},
    {mes:9,titulo:"O Animal Social",autor:"Elliot Aronson e Joshua Aronson",nota:5,formato:"Audiobook",categoria:"Psicologia",capa:"imagens/capa-03.jpg",opiniao:"Pra mim, foi quase um manual do ser humano. Gostei de ver pesquisas desmontando coisas que eu achava óbvias, principalmente quando achamos que estamos raciocinando, mas só estamos justificando o que já fizemos. Quero reler."},
    {mes:9,titulo:"Drácula",autor:"Bram Stoker",nota:4,formato:"Audiobook",categoria:"Terror",capa:"imagens/capa-dracula.jpg",opiniao:"Tive com Drácula a mesma sensação que tive com Frankenstein: eu achava que conhecia a história, mas conhecia mais as versões recontadas. Não me assustou como A Cor que Caiu do Espaço, mas é bem construído, me prendeu e valeu como leitura de lazer."},
    {mes:9,titulo:"Um Sopro de Vida",autor:"Clarice Lispector",nota:3,formato:"E-book",categoria:"Ficção literária",capa:"imagens/capa-04.jpg",opiniao:"Queria muito gostar, mas me perdi nos fragmentos. Parecia um liquidificador de poemas: de vez em quando eu encontrava uma frase que me fazia parar. Reconheço a liberdade da escrita da Clarice, só não consegui gostar da experiência de ler."},
    {mes:9,titulo:"Conversas sobre Política",autor:"Rubem Alves",nota:4,formato:"Audiobook",categoria:"Política",capa:"imagens/capa-conversas-sobre-politica.jpg",opiniao:"Esperava algo mais aprofundado sobre política e encontrei parábolas e histórias curtas. Nem todas me prenderam igual, mas gostei do jeito de bom professor do Rubem Alves, falando de desilusão sem desistir da conversa."},
    {mes:9,titulo:"A Lâmina Mais Cortante",autor:"Rebeca Sousa",nota:2,formato:"Audiobook",categoria:"Fantasia",capa:"imagens/capa-a-lamina-mais-cortante.jpg",opiniao:"Fiquei curiosa por ver tanta propaganda e por ser uma fantasia cristã. A história é fofinha, mas achei tudo muito corrido e mais juvenil do que eu esperava. Meu eu adolescente talvez gostasse mais; pra mim, não deu muito certo."},
    {mes:10,titulo:"A Arte e a Bíblia",autor:"Francis A. Schaeffer",nota:4.5,formato:"Audiobook",categoria:"Teologia",capa:"imagens/capa-a-arte-e-a-biblia.jpg",opiniao:"Foi uma leitura bem tranquila que me fez pensar no pouco valor que a gente às vezes dá à arte na igreja. Gostei da ideia de que criar pode ser uma expressão sincera da fé e do amor a Deus, sem precisar ter um objetivo utilitário pra além disso."},
    {mes:10,titulo:"A Estrada",autor:"Cormac McCarthy",nota:4.5,formato:"E-book",categoria:"Ficção literária",capa:"imagens/capa-01.webp",opiniao:"Foi uma leitura que fiz devagar. Eu queria aproveitar cada momento entre o pai e seu filho no meio de tudo aquilo, em vez de só descobrir o que aconteceria a seguir."},
    {mes:10,titulo:"A Desumanização",autor:"Valter Hugo Mãe",nota:4,formato:"E-book",categoria:"Ficção literária",capa:"imagens/capa-a-desumanizacao-brasil.jpg",opiniao:"A voz da Halla me prendeu. Tem muita beleza no jeito como ela fala do luto, e isso convive com situações de abuso e abandono que me revoltaram. Saí com aquela sensação agridoce de ter amado a escrita e odiado muita coisa que li. Me fez refletir muito, sobre muita coisa."},
    {mes:11,titulo:"Dieta da Poesia",autor:"Afonso Cruz",nota:3.5,formato:"E-book",categoria:"Ficção literária",capa:"imagens/capa-dieta-da-poesia.jpg",opiniao:"Vamos Comprar um Poeta ainda é meu favorito do Afonso Cruz, mas reconheci em Dieta da Poesia a ironia de que tanto gostei no outro livro. Foi divertido acompanhar um menino que troca a comilança pelos livros e vê a imaginação e as relações dele mudarem. Uma leitura bem gostosinha."}
  ];
  const ANO=2026, SEMANA=["D","S","T","Q","Q","S","S"], MES_INICIAL=0;
  const stage=document.getElementById("monthDetailStage");
  const chart=document.getElementById("monthlyBooksChart");
  if(!stage||!chart)return;
  const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const num=v=>Number(v).toLocaleString("pt-BR",{maximumFractionDigits:1});
  function tintaPara(hex){
    const m=/^#?([0-9a-f]{6})$/i.exec(hex||"");if(!m)return "#171719";
    const v=parseInt(m[1],16),lin=c=>(c/=255)<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4);
    const L=.2126*lin(v>>16&255)+.7152*lin(v>>8&255)+.0722*lin(v&255);
    return L>.22?"#171719":"#F2F2F0";
  }
  function fichaHTML(livro,rotulo){
    const cor=CORES[livro.categoria]||"#171719",tinta=tintaPara(cor);
    const pct=Math.max(0,Math.min(5,+livro.nota||0))/5*100;
    return '<div class="ficha-livro">'+
      '<p class="ficha-livro__rotulo">'+esc(rotulo)+'</p>'+
      '<span class="ficha-livro__tag" style="--ficha-cor:'+cor+';--ficha-tinta:'+tinta+'">'+esc(livro.categoria)+'</span>'+
      '<h3 class="ficha-livro__titulo">'+esc(livro.titulo)+'</h3>'+
      '<p class="ficha-livro__autor">'+esc(livro.autor)+'</p>'+
      '<div class="ficha-livro__estrelas" aria-label="Nota '+num(livro.nota)+' de 5">'+
      '<span class="ficha-livro__astros" aria-hidden="true">★★★★★<span style="width:'+pct+'%">★★★★★</span></span>'+
      '<span class="ficha-livro__nota">'+num(livro.nota)+'</span></div>'+
      '<p class="ficha-livro__meta'+(({'Audiobook':' is-audio','E-book':' is-ebook','Físico':' is-fisico'})[livro.formato]||'')+'">'+esc(({"Audiobook":"Ouvido em audiobook","E-book":"Lido em e-book","Físico":"Lido no papel"})[livro.formato]||livro.formato)+'</p>'+
      (livro.opiniao?'<p class="ficha-livro__opiniao">'+esc(livro.opiniao)+'</p>':'')+'</div>';
  }
  stage.innerHTML='<div class="cartao-mes" data-modo="fixo">'+
    '<aside class="cartao-mes__painel" aria-live="polite"></aside>'+
    '<div class="cartao-mes__palco"><div class="cartao-mes__cartao">'+
    '<h2 class="cartao-mes__nome"></h2><div class="cartao-mes__semana" aria-hidden="true"></div>'+
    '<div class="cartao-mes__dias" aria-hidden="true"></div><div class="cartao-mes__livros"></div>'+
    '</div></div></div>';
  const card=stage.querySelector(".cartao-mes"),painel=card.querySelector(".cartao-mes__painel");
  const nome=card.querySelector(".cartao-mes__nome"),semana=card.querySelector(".cartao-mes__semana");
  const dias=card.querySelector(".cartao-mes__dias"),camada=card.querySelector(".cartao-mes__livros");
  let mesAtual=MES_INICIAL,ativo=null,token=0;
  semana.innerHTML=SEMANA.map(d=>"<span>"+d+"</span>").join("");
  function livrosDoMes(indice){return LIVROS.filter(l=>l.mes===indice)}
  let fichaVersao=0;
  function trocarPainel(conteudo){
    // Apenas uma ficha pode existir. Nunca acumulamos as anteriores na troca.
    const versao=++fichaVersao;
    const novo=document.createElement("div");
    novo.className="cartao-mes__ficha is-entrando";
    novo.innerHTML=conteudo;
    painel.replaceChildren(novo);
    requestAnimationFrame(()=>{
      if(versao!==fichaVersao||novo.parentNode!==painel)return;
      requestAnimationFrame(()=>{
        if(versao===fichaVersao&&novo.parentNode===painel)novo.classList.remove("is-entrando");
      });
    });
  }
  function resumo(indice){
    const livros=livrosDoMes(indice),n=livros.length;
    if(!n)return '<p class="cartao-mes__aviso-num">0 livros</p>'+
      '<p class="cartao-mes__aviso-sub">em '+MESES[indice].nome.toLowerCase()+'</p>'+
      '<p class="cartao-mes__resumo">Nenhuma leitura concluída registrada</p>';
    const media=livros.reduce((s,l)=>s+l.nota,0)/n;
    return '<p class="cartao-mes__aviso-num">'+n+' livro'+(n===1?"":"s")+'</p>'+
      '<p class="cartao-mes__aviso-sub">em '+MESES[indice].nome.toLowerCase()+'</p>'+
      '<p class="cartao-mes__resumo">Média '+num(media)+' ★</p>'+
      '<p class="cartao-mes__aviso-dica"><span>Clique num livro para ver os detalhes</span><span class="cartao-mes__seta" aria-hidden="true"></span></p>';
  }
  function desenharCalendario(indice){
    nome.textContent=MESES[indice].nome;
    const inicio=new Date(ANO,indice,1).getDay(),totalDias=new Date(ANO,indice+1,0).getDate();
    const casas=Math.ceil((inicio+totalDias)/7)*7;
    let out="";
    for(let i=0;i<casas;i++){
      const dia=i-inicio+1,col=i%7,visivel=dia>=1&&dia<=totalDias;
      out+='<span class="cartao-mes__dia'+(col===0||col===6?" is-fds":"")+'">'+(visivel?dia:"")+'</span>';
    }
    dias.innerHTML=out;
  }
  function espalharCapas(indice,livros){
    camada.innerHTML="";
    if(!livros.length)return;
    let sem=(indice+3)*9301+49297;
    const rnd=()=>{sem=(sem*16807)%2147483647;return sem/2147483647};
    const jit=a=>(rnd()*2-1)*a;
    const n=livros.length,cols=n<=2?n:n<=4?2:n<=9?3:4;
    const linhas=Math.ceil(n/cols),larg=cols<=2?30:cols===3?23.5:19;
    const alt=larg*1.5*.8,passoX=larg*1.07,passoY=alt*.9,meioY=62;
    const topo=meioY-((linhas-1)*passoY+alt)/2;
    const ordem=livros.map((_,i)=>i).sort(()=>rnd()-.5);
    livros.forEach((l,i)=>{
      const lin=Math.floor(i/cols),col=i%cols,naLinha=Math.min(cols,n-lin*cols);
      const x0=50-(naLinha*passoX)/2+(passoX-larg)/2;
      let x=x0+col*passoX+jit(3),y=topo+lin*passoY+(col%2?3:0)+jit(2.5);
      let giro=jit(7);if(Math.abs(giro)<2)giro=giro<0?-2.5:2.5;
      const b=document.createElement("button");b.type="button";b.className="cartao-mes__livro";
      b.style.cssText="left:"+x.toFixed(2)+"%;top:"+y.toFixed(2)+"%;width:"+larg+"%;--giro:"+giro.toFixed(2)+"deg;z-index:"+(10+ordem.indexOf(i));
      b.setAttribute("aria-label",l.titulo+", de "+l.autor);b.setAttribute("aria-pressed","false");
      if(l.capa){
        b.innerHTML='<img class="cartao-mes__capa" src="'+esc(l.capa)+'" alt="" draggable="false">';
      }else{
        const cor=CORES[l.categoria]||"#171719",tinta=tintaPara(cor);
        b.innerHTML='<span class="cartao-mes__capa cartao-mes__capa--texto" style="--capa-cor:'+cor+';--capa-tinta:'+tinta+'"><b>'+esc(l.titulo)+'</b><small>'+esc(l.autor)+'</small></span>';
      }
      b.addEventListener("click",e=>{e.stopPropagation();escolherLivro(i,livros)});
      camada.appendChild(b);
    });
  }
  function limparSelecao(){
    ativo=null;card.classList.remove("tem-ativo");
    camada.querySelectorAll(".cartao-mes__livro").forEach(b=>{
      b.classList.remove("is-ativo");b.setAttribute("aria-pressed","false");
    });
    trocarPainel(resumo(mesAtual));
  }
  function escolherLivro(indice,livros){
    ativo=ativo===indice?null:indice;
    card.classList.toggle("tem-ativo",ativo!==null);
    const botoes=camada.querySelectorAll(".cartao-mes__livro");
    botoes.forEach((b,i)=>{b.classList.toggle("is-ativo",i===ativo);b.setAttribute("aria-pressed",String(i===ativo))});
    if(ativo===null){trocarPainel(resumo(mesAtual));return}
    const livro=livros[ativo],rotulo=MESES[mesAtual].nome+" · "+String(ativo+1).padStart(2,"0")+"/"+String(livros.length).padStart(2,"0");
    trocarPainel(fichaHTML(livro,rotulo));
    if(window.matchMedia("(max-width:760px)").matches){
      window.setTimeout(()=>painel.scrollIntoView({behavior:"smooth",block:"nearest"}),250);
    }
  }
  function selecionarMes(indice,animar){
    if(indice<0||indice>11)return;
    mesAtual=indice;ativo=null;card.classList.remove("tem-ativo");
    chart.classList.toggle("has-selection",Boolean(animar));
    chart.querySelectorAll(".month").forEach(btn=>{
      const selecionado=animar && Number(btn.dataset.month)===indice;
      btn.setAttribute("aria-pressed",String(selecionado));
    });
    const atual=++token;
    const aplicar=()=>{
      if(atual!==token)return;
      desenharCalendario(indice);
      espalharCapas(indice,livrosDoMes(indice));
      trocarPainel(resumo(indice));
      card.classList.remove("is-changing");
    };
    if(animar){card.classList.add("is-changing");window.setTimeout(aplicar,180)}
    else aplicar();
  }
  card.addEventListener("click",e=>{
    if(ativo!==null&&!e.target.closest(".cartao-mes__livro"))limparSelecao();
  });
  chart.querySelectorAll(".month").forEach(btn=>{
    const indice=Number(btn.dataset.month),qtd=livrosDoMes(indice).length;
    btn.setAttribute("aria-label",MESES[indice].nome+": "+qtd+" "+(qtd===1?"livro":"livros"));
    btn.querySelector(".month-count").textContent=String(qtd);
    btn.querySelector(".month-bar").style.setProperty("--count",qtd);
    btn.classList.toggle("is-zero",qtd===0);
    btn.addEventListener("click",()=>selecionarMes(indice,true));
  });
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&ativo!==null)limparSelecao();
  });
  selecionarMes(MES_INICIAL,false);

  /* Resumo de cada mês no hover das barras. RASCUNHO: textos para o Mateus aprovar.
     tit = manchete curta; txt = uma linha com o fato. Os números de formato vêm de LIVROS. */
  // RASCUNHO: observações só nos meses em que há algo a dizer (o Mateus ainda vai aprovar)
  const INSIGHTS={
    2:{tit:"O único mês zerado",txt:"Depois de março, nenhum mês ficou sem livro."},
    4:{tit:"A virada dos fones",txt:"Até abril, nenhum audiobook. De maio a outubro, eles foram maioria em todos os meses."},
    6:{tit:"Começa o segundo semestre",txt:"Daqui até dezembro foram 23 livros, mais que o dobro dos 10 do primeiro semestre."},
    9:{tit:"O mês dos extremos",txt:"O mês mais cheio teve duas notas 5 e também a nota mais baixa do ano."}
  };
  (function(){
    const balao=document.createElement("div");balao.className="mes-balao";balao.setAttribute("aria-hidden","true");
    chart.appendChild(balao);
    function mostra(btn){
      const i=Number(btn.dataset.month),r=INSIGHTS[i];
      if(!r){balao.classList.remove("on");return}
      balao.innerHTML='<p class="mes-balao__rot">'+esc(MESES[i].nome)+'</p><p class="mes-balao__tit">'+esc(r.tit)+'</p><p class="mes-balao__txt">'+esc(r.txt)+'</p>';
      const cr=chart.getBoundingClientRect(),br=btn.getBoundingClientRect(),w=balao.offsetWidth;
      let x=br.left-cr.left+br.width/2-w/2;x=Math.max(0,Math.min(cr.width-w,x));
      const bar=btn.querySelector(".month-bar"),topo=(bar&&bar.getBoundingClientRect().height?bar.getBoundingClientRect().top:br.top+br.height*.7)-cr.top;
      balao.style.left=Math.round(x)+"px";balao.style.top=Math.round(topo-30)+"px";
      balao.classList.add("on");
    }
    const esconde=()=>balao.classList.remove("on");
    chart.querySelectorAll(".month").forEach(btn=>{
      if(INSIGHTS[Number(btn.dataset.month)])btn.classList.add("tem-insight");
      btn.addEventListener("mouseenter",()=>mostra(btn));
      btn.addEventListener("focus",()=>mostra(btn));
      btn.addEventListener("mouseleave",esconde);
      btn.addEventListener("blur",esconde);
      btn.addEventListener("click",()=>{mostra(btn);if(matchMedia("(hover:none)").matches){clearTimeout(btn._t);btn._t=setTimeout(esconde,3200)}});
    });
  })();
})();