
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
    "color": "#f6a13e",
    "ink": "#241b16",
    "cover": "imagens/capa-09.webp",
    "spine": null,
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
    "color": "#f1f0e9",
    "ink": "#141414",
    "cover": "imagens/capa-04.jpg",
    "spine": null,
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
    "color": "#e5d7bd",
    "ink": "#29261e",
    "cover": "imagens/capa-06.jpg",
    "spine": null,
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
    "color": "#2265b3",
    "ink": "#fff",
    "cover": "imagens/capa-07.jpg",
    "spine": null,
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
    "color": "#e5d7bd",
    "ink": "#29261e",
    "cover": "imagens/capa-01.webp",
    "spine": null,
    "thickness": 18,
    "pages": 220
  },
  {
    "title": "Storytelling com Dados",
    "color": "#242e70",
    "ink": "#fff",
    "cover": "imagens/capa-02.webp",
    "spine": null,
    "thickness": 25,
    "pages": 304
  },
  {
    "title": "O Animal Social",
    "color": "#f6eb65",
    "ink": "#111",
    "cover": "imagens/capa-03.jpg",
    "spine": null,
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
    "color": "#e0b8db",
    "ink": "#1b1620",
    "cover": "imagens/capa-05.jpg",
    "spine": null,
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
    "color": "#ff8aab",
    "ink": "#111",
    "cover": "imagens/capa-08.jpg",
    "spine": null,
    "thickness": 25,
    "pages": 349
  }
];
// ===== Estante 3D =====
// data: [título, cor, cor do texto, (opcional) URL da foto da capa]
const row=document.getElementById('demoBooks'), slider=document.getElementById('angleInspector'), out=document.getElementById('angleReadout');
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
const rows=[];
for(let shelfIndex=0;shelfIndex<3;shelfIndex++){
  const shelf=document.createElement('div');
  shelf.className='shelf-line book-row motion-row';
  shelf.setAttribute('role','group');
  shelf.setAttribute('aria-label',`Fileira ${shelfIndex+1} de 3`);
  row.appendChild(shelf);
  rows.push(shelf);
}

data.forEach(({title,color,ink,cover:coverUrl,spine:spineUrl,pages},i)=>{
  // Espessuras visuais: ajustáveis individualmente sem alterar o prisma 3D.
  // Espessura visual derivada da paginação de referência, em faixas suaves.
  const t=getBookThickness(pages), h=195+(i*37%110), w=Math.round(h*.66);   // espessura, altura, largura da capa
  const a=OPEN_RY*Math.PI/180;
  const open=Math.ceil(w*Math.cos(a)+t*Math.sin(a))+6;          // largura projetada do livro aberto
  const slot=document.createElement('button');
  slot.type='button'; slot.className='b3d-slot';
  slot.style.cssText=`--t:${t}px;--h:${h}px;--w:${w}px;--open:${open}px;--color:${color};--ink:${ink}`;
  if(coverUrl) slot.style.setProperty('--cover-img',`url("${coverUrl}")`);
  if(spineUrl) slot.style.setProperty('--spine-img',`url("${spineUrl}")`);
  slot.setAttribute('aria-label','Selecionar '+title); slot.setAttribute('aria-pressed','false');
  slot.innerHTML=`<span class="b3d-scene"><span class="b3d-book">
    <span class="b3d-face b3d-back"></span>
    <span class="b3d-face b3d-bottom"></span>
    <span class="b3d-face b3d-fore"></span>
    <span class="b3d-face b3d-top"></span>
    <span class="b3d-face b3d-spine${spineUrl?' has-image':''}"><span>${escapeHTML(title)}</span></span>
    <span class="b3d-face b3d-cover${coverUrl?' has-image':''}"><small>LEITURAS / 2026</small><strong>${escapeHTML(title)}</strong><small>CAPA · DEMONSTRAÇÃO</small></span>
  </span></span>`;
  rows[Math.floor(i/11)].appendChild(slot);
  const item={slot,book:slot.querySelector('.b3d-book'),title};
  items.push(item); slot.onclick=()=>select(item);
});
function clearScrub(){items.forEach(i=>{i.slot.classList.remove('is-scrubbing');i.book.style.removeProperty('--ry');i.book.style.removeProperty('--rx')})}
function select(item){
  clearScrub();
  active=(active===item)?null:item;               // clicar no aberto fecha; clicar em outro troca
  items.forEach(i=>{const on=i===active;i.slot.classList.toggle('is-active',on);i.slot.setAttribute('aria-pressed',String(on))});
  const v=active?90:0; slider.value=v; out.textContent=v+'°';
  if(active && window.matchMedia('(max-width:700px)').matches){
    active.slot.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
  }
}
// Inspetor: 0° = só lombada, 90° = capa de frente. Move o mesmo prisma, sem trocar de face.
slider.addEventListener('input',()=>{
  if(!active) select(items[16]);
  const p=Number(slider.value)/90;
  active.slot.classList.add('is-scrubbing');
  active.book.style.setProperty('--ry',(90-(90-OPEN_RY)*p)+'deg');
  active.book.style.setProperty('--rx',(OPEN_RX*p)+'deg');
  out.textContent=slider.value+'°';
});
document.getElementById('inspectSample').onclick=()=>{if(active!==items[16])select(items[16]);else{clearScrub();slider.value=90;out.textContent='90°'}};
document.getElementById('resetShelf').onclick=()=>{if(active)select(active)};
const env=document.getElementById('demoEnvelope');function flip(){env.classList.toggle('open');env.setAttribute('aria-pressed',String(env.classList.contains('open')))}env.onclick=flip;env.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}};document.getElementById('resetEnvelope').onclick=()=>{env.classList.remove('open');env.setAttribute('aria-pressed','false')}})();
