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
    {mes:0,titulo:"E Não Sobrou Nenhum",autor:"Agatha Christie",nota:4,formato:"E-book",categoria:"Romance policial",capa:"imagens/capa-08.jpg"},
    {mes:0,titulo:"Sociedade do Cansaço",autor:"Byung-Chul Han",nota:3.5,formato:"E-book",categoria:"Filosofia",capa:"imagens/capa-sociedade-do-cansaco.jpg"},
    {mes:0,titulo:"A Cabeça do Santo",autor:"Socorro Acioli",nota:4.5,formato:"E-book",categoria:"Ficção literária",capa:"imagens/capa-09.webp"},
    {mes:1,titulo:"Diário do Subsolo",autor:"Fiódor Dostoiévski",nota:4,formato:"E-book",categoria:"Ficção literária",capa:"imagens/capa-diario-do-subsolo.jpg"},
    {mes:3,titulo:"Em Guarda",autor:"William Lane Craig",nota:5,formato:"Físico",categoria:"Teologia",capa:"imagens/capa-07.jpg"},
    {mes:4,titulo:"O Conto da Aia",autor:"Margaret Atwood",nota:4.5,formato:"E-book",categoria:"Ficção científica",capa:"imagens/capa-o-conto-da-aia.jpg"},
    {mes:4,titulo:"Duna",autor:"Frank Herbert",nota:4.5,formato:"Audiobook",categoria:"Ficção científica",capa:"imagens/capa-duna.jpg"},
    {mes:4,titulo:"As Intermitências da Morte",autor:"José Saramago",nota:4.5,formato:"Audiobook",categoria:"Ficção literária",capa:"imagens/capa-as-intermitencias-da-morte.jpg"},
    {mes:5,titulo:"Guia Prático do Eneagrama",autor:"Beatrice Chestnut e Urânio Paes",nota:4.5,formato:"Audiobook",categoria:"Autoajuda",capa:"imagens/capa-guia-pratico-do-eneagrama.jpg"},
    {mes:5,titulo:"O Deus que Destrói Sonhos",autor:"Rodrigo Bibo",nota:4.5,formato:"Audiobook",categoria:"Teologia",capa:"imagens/capa-o-deus-que-destroi-sonhos.jpg"},
    {mes:6,titulo:"Sapiens",autor:"Yuval Noah Harari",nota:4.5,formato:"E-book",categoria:"História",capa:"imagens/capa-sapiens.jpg"},
    {mes:6,titulo:"A Arte da Guerra",autor:"Sun Tzu",nota:4,formato:"Audiobook",categoria:"Estratégia militar",capa:"imagens/capa-a-arte-da-guerra.jpg"},
    {mes:6,titulo:"Até que Nada Mais Importe",autor:"Luciano Subirá",nota:4,formato:"Audiobook",categoria:"Teologia",capa:"imagens/capa-ate-que-nada-mais-importe.jpg"},
    {mes:6,titulo:"Capitães da Areia",autor:"Jorge Amado",nota:3.5,formato:"Audiobook",categoria:"Ficção literária",capa:"imagens/capa-capitaes-da-areia.jpg"},
    {mes:7,titulo:"Fausto",autor:"Del Candeias",nota:2.5,formato:"Audiobook",categoria:"Fantasia",capa:"imagens/capa-fausto.jpg"},
    {mes:7,titulo:"Vamos Comprar um Poeta",autor:"Afonso Cruz",nota:5,formato:"Audiobook",categoria:"Ficção literária",capa:"imagens/capa-vamos-comprar-um-poeta.jpg"},
    {mes:7,titulo:"A Coragem de Envelhecer",autor:"Becca Levy",nota:4,formato:"Audiobook",categoria:"Psicologia",capa:"imagens/capa-a-coragem-de-envelhecer.jpg"},
    {mes:7,titulo:"Eu que Nunca Conheci os Homens",autor:"Jacqueline Harpman",nota:4.5,formato:"Audiobook",categoria:"Ficção científica",capa:"imagens/capa-06.jpg"},
    {mes:8,titulo:"O Deus Pródigo",autor:"Timothy Keller",nota:5,formato:"E-book",categoria:"Teologia",capa:"imagens/capa-05.jpg"},
    {mes:8,titulo:"E Eu Não Sou uma Mulher?",autor:"Sojourner Truth",nota:4,formato:"Audiobook",categoria:"Biografia",capa:"imagens/capa-e-eu-nao-sou-uma-mulher.jpg"},
    {mes:8,titulo:"A Cor que Caiu do Espaço",autor:"H. P. Lovecraft",nota:4,formato:"Audiobook",categoria:"Terror",capa:"imagens/capa-a-cor-que-caiu-do-espaco.jpg"},
    {mes:8,titulo:"Blade Runner",autor:"Philip K. Dick",nota:4,formato:"Audiobook",categoria:"Ficção científica",capa:"imagens/capa-blade-runner.jpg"},
    {mes:8,titulo:"O Nariz",autor:"Nikolai Gógol",nota:2.5,formato:"E-book",categoria:"Ficção literária",capa:"imagens/capa-o-nariz.jpg"},
    {mes:9,titulo:"Storytelling com Dados",autor:"Cole Nussbaumer Knaflic",nota:5,formato:"Físico",categoria:"Design",capa:"imagens/capa-02.webp"},
    {mes:9,titulo:"O Animal Social",autor:"Elliot Aronson e Joshua Aronson",nota:5,formato:"Audiobook",categoria:"Psicologia",capa:"imagens/capa-03.jpg"},
    {mes:9,titulo:"Drácula",autor:"Bram Stoker",nota:4,formato:"Audiobook",categoria:"Terror",capa:"imagens/capa-dracula.jpg"},
    {mes:9,titulo:"Um Sopro de Vida",autor:"Clarice Lispector",nota:3,formato:"E-book",categoria:"Ficção literária",capa:"imagens/capa-04.jpg"},
    {mes:9,titulo:"Conversas sobre Política",autor:"Rubem Alves",nota:4,formato:"Audiobook",categoria:"Política",capa:"imagens/capa-conversas-sobre-politica.jpg"},
    {mes:9,titulo:"A Lâmina Mais Cortante",autor:"Rebeca Sousa",nota:2,formato:"Audiobook",categoria:"Fantasia",capa:"imagens/capa-a-lamina-mais-cortante.jpg"},
    {mes:10,titulo:"A Arte e a Bíblia",autor:"Francis A. Schaeffer",nota:4.5,formato:"Audiobook",categoria:"Teologia",capa:"imagens/capa-a-arte-e-a-biblia.jpg"},
    {mes:10,titulo:"A Estrada",autor:"Cormac McCarthy",nota:4.5,formato:"E-book",categoria:"Ficção literária",capa:"imagens/capa-01.webp"},
    {mes:10,titulo:"A Desumanização",autor:"Valter Hugo Mãe",nota:4,formato:"E-book",categoria:"Ficção literária",capa:"imagens/capa-a-desumanizacao-brasil.jpg"},
    {mes:11,titulo:"Dieta da Poesia",autor:"Afonso Cruz",nota:3.5,formato:"E-book",categoria:"Ficção literária",capa:"imagens/capa-dieta-da-poesia.jpg"}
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
      '<p class="ficha-livro__meta'+(({'Audiobook':' is-audio','E-book':' is-ebook','Físico':' is-fisico'})[livro.formato]||'')+'">'+esc(({"Audiobook":"Ouvido em audiobook","E-book":"Lido em e-book","Físico":"Lido no papel"})[livro.formato]||livro.formato)+'</p></div>';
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