
(()=>{const base=document.getElementById('baseTab'),test=document.getElementById('testTab'),wrap=document.getElementById('demoWrap');const original=[...document.body.children].filter(e=>e!==wrap&&e!==document.querySelector('.demo-nav')&&e.tagName!=='SCRIPT'&&e.tagName!=='STYLE');function switchTab(on){wrap.classList.toggle('on',on);original.forEach(e=>e.hidden=on);base.setAttribute('aria-selected',String(!on));test.setAttribute('aria-selected',String(on));window.scrollTo(0,0)}base.onclick=()=>switchTab(false);test.onclick=()=>switchTab(true);document.querySelectorAll('.demo-switch button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.demo-switch button').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('.demo-panel').forEach(x=>x.classList.toggle('active',x.id===b.dataset.panel))});const data=[
  {
    "title": "A Arte e a Bíblia",
    "author": "Francis A. Schaeffer",
    "color": "#d46628",
    "ink": "#fff5df",
    "cover": null,
    "spine": null,
    "thickness": 12,
    "pages": 80
  },
  {
    "title": "A Desumanização",
    "author": "Valter Hugo Mãe",
    "color": "#ad2428",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 18,
    "pages": 194
  },
  {
    "title": "A Lâmina Mais Cortante",
    "author": "Rebeca Sousa",
    "color": "#f4e2c4",
    "ink": "#111",
    "cover": null,
    "spine": null,
    "thickness": 22,
    "pages": 272
  },
  {
    "title": "Em Guarda",
    "author": "William Lane Craig",
    "color": "#080B2D",
    "ink": "#F6F2E7",
    "cover": "imagens/capa-07.jpg",
    "spine": null,
    "spineAccent": "#9BA5C8",
    "thickness": 25,
    "pages": 320
  },
  {
    "title": "E Eu Não Sou uma Mulher?",
    "author": "Sojourner Truth",
    "color": "#cf4c31",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 18,
    "pages": 216
  },
  {
    "title": "A Cor que Caiu do Espaço",
    "author": "H. P. Lovecraft",
    "color": "#2265b3",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 12,
    "pages": 120
  },
  {
    "title": "Sapiens",
    "author": "Yuval Noah Harari",
    "color": "#ad2428",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 34,
    "pages": 532
  },
  {
    "title": "A Arte da Guerra",
    "author": "Sun Tzu",
    "color": "#f4e2c4",
    "ink": "#111",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 132
  },
  {
    "title": "Capitães da Areia",
    "author": "Jorge Amado",
    "color": "#242e70",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 22,
    "pages": 288
  },
  {
    "title": "O Conto da Aia",
    "author": "Margaret Atwood",
    "color": "#4a6b65",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 25,
    "pages": 368
  },
  {
    "title": "Diário do Subsolo",
    "author": "Fiódor Dostoiévski",
    "color": "#b9e44d",
    "ink": "#111",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 151
  },
  {
    "title": "A Cabeça do Santo",
    "author": "Socorro Acioli",
    "color": "#FFD500",
    "ink": "#171511",
    "cover": "imagens/capa-09.webp",
    "spine": null,
    "spineAccent": "#171511",
    "thickness": 18,
    "pages": 176
  },
  {
    "title": "Conversas sobre Política",
    "author": "Rubem Alves",
    "color": "#f04335",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 134
  },
  {
    "title": "Um Sopro de Vida",
    "author": "Clarice Lispector",
    "color": "#B6A39A",
    "ink": "#201A18",
    "cover": "imagens/capa-04.jpg",
    "spine": null,
    "spineAccent": "#F1E8DC",
    "thickness": 18,
    "pages": 172
  },
  {
    "title": "Blade Runner",
    "author": "Philip K. Dick",
    "color": "#b9e44d",
    "ink": "#111",
    "cover": null,
    "spine": null,
    "thickness": 22,
    "pages": 288
  },
  {
    "title": "O Nariz",
    "author": "Nikolai Gógol",
    "color": "#ff8aab",
    "ink": "#111",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 128
  },
  {
    "title": "Vamos Comprar um Poeta",
    "author": "Afonso Cruz",
    "color": "#f6a13e",
    "ink": "#241b16",
    "cover": null,
    "spine": null,
    "thickness": 12,
    "pages": 96
  },
  {
    "title": "Eu que Nunca Conheci os Homens",
    "author": "Jacqueline Harpman",
    "color": "#F5E923",
    "ink": "#29166D",
    "cover": "imagens/capa-06.jpg",
    "spine": null,
    "spineAccent": "#E72D82",
    "thickness": 18,
    "pages": 192
  },
  {
    "title": "Até que Nada Mais Importe",
    "author": "Luciano Subirá",
    "color": "#f04335",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 157
  },
  {
    "title": "Guia Prático do Eneagrama",
    "author": "Beatrice Chestnut e Urânio Paes",
    "color": "#f6eb65",
    "ink": "#111",
    "cover": null,
    "spine": null,
    "thickness": 22,
    "pages": 288
  },
  {
    "title": "Duna",
    "author": "Frank Herbert",
    "color": "#e0b8db",
    "ink": "#1b1620",
    "cover": null,
    "spine": null,
    "thickness": 34,
    "pages": 680
  },
  {
    "title": "Sociedade do Cansaço",
    "author": "Byung-Chul Han",
    "color": "#40367e",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 132
  },
  {
    "title": "Dieta da Poesia",
    "author": "Afonso Cruz",
    "color": "#f6a13e",
    "ink": "#241b16",
    "cover": null,
    "spine": null,
    "thickness": 12,
    "pages": 96
  },
  {
    "title": "A Estrada",
    "author": "Cormac McCarthy",
    "color": "#B0A6A1",
    "ink": "#211D1A",
    "cover": "imagens/capa-01.webp",
    "spine": null,
    "spineAccent": "#D52F2F",
    "thickness": 18,
    "pages": 220
  },
  {
    "title": "Storytelling com Dados",
    "author": "Cole Nussbaumer Knaflic",
    "color": "#14558A",
    "ink": "#FFFFFF",
    "cover": "imagens/capa-02.webp",
    "spine": null,
    "spineAccent": "#A8C8E8",
    "thickness": 25,
    "pages": 304
  },
  {
    "title": "O Animal Social",
    "author": "Elliot Aronson e Joshua Aronson",
    "color": "#316879",
    "ink": "#F4A071",
    "cover": "imagens/capa-03.jpg",
    "spine": null,
    "spineAccent": "#F4A071",
    "thickness": 29,
    "pages": 504
  },
  {
    "title": "Drácula",
    "author": "Bram Stoker",
    "color": "#4a6b65",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 18,
    "pages": 168
  },
  {
    "title": "O Deus Pródigo",
    "author": "Timothy Keller",
    "color": "#E9E66D",
    "ink": "#201C19",
    "cover": "imagens/capa-05.jpg",
    "spine": null,
    "spineAccent": "#60482F",
    "thickness": 12,
    "pages": 112
  },
  {
    "title": "Fausto",
    "author": "Del Candeias",
    "color": "#40367e",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 160
  },
  {
    "title": "A Coragem de Envelhecer",
    "author": "Becca Levy",
    "color": "#d46628",
    "ink": "#fff5df",
    "cover": null,
    "spine": null,
    "thickness": 22,
    "pages": 272
  },
  {
    "title": "O Deus que Destrói Sonhos",
    "author": "Rodrigo Bibo",
    "color": "#f1f0e9",
    "ink": "#141414",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 158
  },
  {
    "title": "As Intermitências da Morte",
    "author": "José Saramago",
    "color": "#cf4c31",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 18,
    "pages": 220
  },
  {
    "title": "E Não Sobrou Nenhum",
    "author": "Agatha Christie",
    "color": "#C51D50",
    "ink": "#F8EBDD",
    "cover": "imagens/capa-08.jpg",
    "spine": null,
    "spineAccent": "#A9CDBB",
    "thickness": 25,
    "pages": 349
  }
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

data.forEach(({title,author,color,ink,spineAccent,cover:coverUrl,spine:spineUrl,pages},i)=>{
  // A proporção entre livros continua baseada nas páginas; a escala de exibição
  // amplia o conjunto para ocupar melhor a largura disponível na tela.
  const baseThickness=getBookThickness(pages), h=Math.round(getMaxBookHeight()*heightRatios[i]), w=Math.round(h*.66);
  const t=Math.round(baseThickness*getDisplayThicknessScale());
  const a=OPEN_RY*Math.PI/180;
  const open=Math.ceil(w*Math.cos(a)+t*Math.sin(a))+6;
  const slot=document.createElement('button');
  slot.type='button'; slot.className='b3d-slot';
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
function select(item){
  clearScrub();
  active=(active===item)?null:item;               // clicar no aberto fecha; clicar em outro troca
  items.forEach(i=>{const on=i===active;i.slot.classList.toggle('is-active',on);i.slot.setAttribute('aria-pressed',String(on))});
  
  const selection=document.getElementById('bookSelection');
  const selectedTitle=document.getElementById('selectedBookTitle');
  if(selection&&selectedTitle){selection.hidden=!active;selectedTitle.textContent=active?active.title:''}
  if(active && window.matchMedia('(max-width:700px)').matches){
    active.slot.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
  }
}
const env=document.getElementById('demoEnvelope');function flip(){env.classList.toggle('open');env.setAttribute('aria-pressed',String(env.classList.contains('open')))}env.onclick=flip;env.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}};document.getElementById('resetEnvelope').onclick=()=>{env.classList.remove('open');env.setAttribute('aria-pressed','false')}})();
