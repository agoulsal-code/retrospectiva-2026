
(()=>{const base=document.getElementById('baseTab'),test=document.getElementById('testTab'),wrap=document.getElementById('demoWrap');const original=[...document.body.children].filter(e=>e!==wrap&&e!==document.querySelector('.demo-nav')&&e.tagName!=='SCRIPT'&&e.tagName!=='STYLE');function switchTab(on){wrap.classList.toggle('on',on);original.forEach(e=>e.hidden=on);base.setAttribute('aria-selected',String(!on));test.setAttribute('aria-selected',String(on));window.scrollTo(0,0)}base.onclick=()=>switchTab(false);test.onclick=()=>switchTab(true);document.querySelectorAll('.demo-switch button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.demo-switch button').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('.demo-panel').forEach(x=>x.classList.toggle('active',x.id===b.dataset.panel))});const data=[
  {
    "title": "A Arte e a Bíblia",
    "color": "#d46628",
    "ink": "#fff5df",
    "cover": null,
    "spine": null,
    "thickness": 12,
    "pages": 80
  },
  {
    "title": "A Desumanização",
    "color": "#ad2428",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 18,
    "pages": 194
  },
  {
    "title": "A Lâmina Mais Cortante",
    "color": "#f4e2c4",
    "ink": "#111",
    "cover": null,
    "spine": null,
    "thickness": 22,
    "pages": 272
  },
  {
    "title": "E Eu Não Sou uma Mulher?",
    "color": "#cf4c31",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 18,
    "pages": 216
  },
  {
    "title": "A Cor que Caiu do Espaço",
    "color": "#2265b3",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 12,
    "pages": 120
  },
  {
    "title": "Sapiens",
    "color": "#ad2428",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 34,
    "pages": 532
  },
  {
    "title": "A Arte da Guerra",
    "color": "#f4e2c4",
    "ink": "#111",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 132
  },
  {
    "title": "Capitães da Areia",
    "color": "#242e70",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 22,
    "pages": 288
  },
  {
    "title": "O Conto da Aia",
    "color": "#4a6b65",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 25,
    "pages": 368
  },
  {
    "title": "Diário do Subsolo",
    "color": "#b9e44d",
    "ink": "#111",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 151
  },
  {
    "title": "A Cabeça do Santo",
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
    "color": "#f04335",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 134
  },
  {
    "title": "Um Sopro de Vida",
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
    "color": "#b9e44d",
    "ink": "#111",
    "cover": null,
    "spine": null,
    "thickness": 22,
    "pages": 288
  },
  {
    "title": "O Nariz",
    "color": "#ff8aab",
    "ink": "#111",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 128
  },
  {
    "title": "Vamos Comprar um Poeta",
    "color": "#f6a13e",
    "ink": "#241b16",
    "cover": null,
    "spine": null,
    "thickness": 12,
    "pages": 96
  },
  {
    "title": "Eu que Nunca Conheci os Homens",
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
    "color": "#f04335",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 157
  },
  {
    "title": "Guia Prático do Eneagrama",
    "color": "#f6eb65",
    "ink": "#111",
    "cover": null,
    "spine": null,
    "thickness": 22,
    "pages": 288
  },
  {
    "title": "Duna",
    "color": "#e0b8db",
    "ink": "#1b1620",
    "cover": null,
    "spine": null,
    "thickness": 34,
    "pages": 680
  },
  {
    "title": "Em Guarda",
    "color": "#080B2D",
    "ink": "#F6F2E7",
    "cover": "imagens/capa-07.jpg",
    "spine": null,
    "spineAccent": "#9BA5C8",
    "thickness": 25,
    "pages": 320
  },
  {
    "title": "Sociedade do Cansaço",
    "color": "#40367e",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 132
  },
  {
    "title": "Dieta da Poesia",
    "color": "#f6a13e",
    "ink": "#241b16",
    "cover": null,
    "spine": null,
    "thickness": 12,
    "pages": 96
  },
  {
    "title": "A Estrada",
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
    "color": "#F5F6F4",
    "ink": "#14558A",
    "cover": "imagens/capa-02.webp",
    "spine": null,
    "spineAccent": "#A8C8E8",
    "thickness": 25,
    "pages": 304
  },
  {
    "title": "O Animal Social",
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
    "color": "#4a6b65",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 18,
    "pages": 168
  },
  {
    "title": "O Deus Pródigo",
    "color": "#E9E66D",
    "ink": "#201C19",
    "cover": "imagens/capa-05.jpg",
    "spine": null,
    "spineAccent": "#60482F",
    "thickness": 12,
    "pages": 112
  },
  {
    "title": "Fausto (adaptação)",
    "color": "#40367e",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 160
  },
  {
    "title": "A Coragem de Envelhecer",
    "color": "#d46628",
    "ink": "#fff5df",
    "cover": null,
    "spine": null,
    "thickness": 22,
    "pages": 272
  },
  {
    "title": "O Deus que Destrói Sonhos",
    "color": "#f1f0e9",
    "ink": "#141414",
    "cover": null,
    "spine": null,
    "thickness": 15,
    "pages": 158
  },
  {
    "title": "As Intermitências da Morte",
    "color": "#cf4c31",
    "ink": "#fff",
    "cover": null,
    "spine": null,
    "thickness": 18,
    "pages": 220
  },
  {
    "title": "E Não Sobrou Nenhum",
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
const items=[]; let active=null;
const spineStyles=["editorial","bold","serif","band","minimal","graphic","serif","bold","editorial","band","graphic","minimal","serif","bold","editorial","graphic","serif","bold","band","editorial","minimal","bold","graphic","serif","editorial","band","bold","serif","minimal","graphic","editorial","bold","serif"];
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

data.forEach(({title,color,ink,spineAccent,cover:coverUrl,spine:spineUrl,pages},i)=>{
  // A proporção entre livros continua baseada nas páginas; a escala de exibição
  // amplia o conjunto para ocupar melhor a largura disponível na tela.
  const baseThickness=getBookThickness(pages), h=195+(i*37%110), w=Math.round(h*.66);
  const t=Math.round(baseThickness*getDisplayThicknessScale());
  const a=OPEN_RY*Math.PI/180;
  const open=Math.ceil(w*Math.cos(a)+t*Math.sin(a))+6;
  const slot=document.createElement('button');
  slot.type='button'; slot.className='b3d-slot';
  const spineStyle=spineStyles[i]||'editorial';
  slot.style.cssText=`--t:${t}px;--h:${h}px;--w:${w}px;--open:${open}px;--color:${color};--ink:${ink};--spine-accent:${spineAccent||ink}`;
  if(spineUrl) slot.style.setProperty('--spine-img',`url("${spineUrl}")`);
  slot.setAttribute('aria-label','Selecionar '+title); slot.setAttribute('aria-pressed','false');
  slot.innerHTML=`<span class="b3d-scene"><span class="b3d-book">
    <span class="b3d-face b3d-back"></span>
    <span class="b3d-face b3d-bottom"></span>
    <span class="b3d-face b3d-fore"></span>
    <span class="b3d-face b3d-top"></span>
    <span class="b3d-face b3d-spine spine-style-${spineStyle}${spineUrl?' has-image':''}"><span class="spine-kicker">2026 · LEITURAS</span><span class="spine-title">${escapeHTML(title)}</span><span class="spine-rule"></span><span class="spine-mark" aria-hidden="true"></span></span>
    <span class="b3d-face b3d-cover${coverUrl?' has-image':''}">${coverUrl?`<img class="b3d-cover-image" src="${escapeHTML(coverUrl)}" alt="" aria-hidden="true" draggable="false">`:''}<small>LEITURAS / 2026</small><strong>${escapeHTML(title)}</strong><small>CAPA · DEMONSTRAÇÃO</small></span>
  </span></span>`;
  row.appendChild(slot);
  const item={slot,book:slot.querySelector('.b3d-book'),title,baseThickness,width:w};
  items.push(item); slot.onclick=()=>select(item);
});
applyDisplayThicknessScale();
window.addEventListener('resize',applyDisplayThicknessScale,{passive:true});
function clearScrub(){items.forEach(i=>{i.slot.classList.remove('is-scrubbing');i.book.style.removeProperty('--ry');i.book.style.removeProperty('--rx')})}
function select(item){
  clearScrub();
  active=(active===item)?null:item;               // clicar no aberto fecha; clicar em outro troca
  items.forEach(i=>{const on=i===active;i.slot.classList.toggle('is-active',on);i.slot.setAttribute('aria-pressed',String(on))});
  
  if(active && window.matchMedia('(max-width:700px)').matches){
    active.slot.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
  }
}
const env=document.getElementById('demoEnvelope');function flip(){env.classList.toggle('open');env.setAttribute('aria-pressed',String(env.classList.contains('open')))}env.onclick=flip;env.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}};document.getElementById('resetEnvelope').onclick=()=>{env.classList.remove('open');env.setAttribute('aria-pressed','false')}})();
