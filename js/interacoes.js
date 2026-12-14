
(()=>{const base=document.getElementById('baseTab'),test=document.getElementById('testTab'),wrap=document.getElementById('demoWrap');const original=[...document.body.children].filter(e=>e!==wrap&&e!==document.querySelector('.demo-nav')&&e.tagName!=='SCRIPT'&&e.tagName!=='STYLE');function switchTab(on){wrap.classList.toggle('on',on);original.forEach(e=>e.hidden=on);base.setAttribute('aria-selected',String(!on));test.setAttribute('aria-selected',String(on));window.scrollTo(0,0)}base.onclick=()=>switchTab(false);test.onclick=()=>switchTab(true);document.querySelectorAll('.demo-switch button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.demo-switch button').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('.demo-panel').forEach(x=>x.classList.toggle('active',x.id===b.dataset.panel))});const data=[['A Cabeça do Santo','#f6a13e','#241b16'],['Duna','#d46628','#fff5df'],['A Estrada','#e5d7bd','#29261e'],['Drácula','#ad2428','#fff'],['Sapiens','#f4e2c4','#111'],['O Conto da Aia','#f04335','#fff'],['Blade Runner','#242e70','#fff'],['O Nariz','#f6eb65','#111'],['Storytelling com Dados','#f1f0e9','#141414'],['A Desumanização','#4a6b65','#fff'],['O Deus Pródigo','#e0b8db','#1b1620'],['A Arte da Guerra','#cf4c31','#fff'],['Capitães da Areia','#2265b3','#fff'],['Sociedade do Cansaço','#b9e44d','#111'],['Um Sopro de Vida','#ff8aab','#111'],['A Cor que Caiu do Espaço','#40367e','#fff']];
// ===== Estante 3D =====
// data: [título, cor, cor do texto, (opcional) URL da foto da capa]
const row=document.getElementById('demoBooks'), slider=document.getElementById('angleInspector'), out=document.getElementById('angleReadout');
const OPEN_RY=0, OPEN_RX=0;      // pose final (capa de frente, giro completo de 90°): manter igual ao CSS .is-active .b3d-book
const escapeHTML=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const items=[]; let active=null;
data.forEach(([title,color,ink,coverUrl],i)=>{
  const t=22+(i*13%22), h=195+(i*37%110), w=Math.round(h*.66);   // espessura, altura, largura da capa
  const a=OPEN_RY*Math.PI/180;
  const open=Math.ceil(w*Math.cos(a)+t*Math.sin(a))+6;          // largura projetada do livro aberto
  const slot=document.createElement('button');
  slot.type='button'; slot.className='b3d-slot';
  slot.style.cssText=`--t:${t}px;--h:${h}px;--w:${w}px;--open:${open}px;--color:${color};--ink:${ink}`;
  if(coverUrl) slot.style.setProperty('--cover-img',`url("${coverUrl}")`);
  slot.setAttribute('aria-label','Selecionar '+title); slot.setAttribute('aria-pressed','false');
  slot.innerHTML=`<span class="b3d-scene"><span class="b3d-book">
    <span class="b3d-face b3d-back"></span>
    <span class="b3d-face b3d-bottom"></span>
    <span class="b3d-face b3d-fore"></span>
    <span class="b3d-face b3d-top"></span>
    <span class="b3d-face b3d-spine"><span>${escapeHTML(title)}</span></span>
    <span class="b3d-face b3d-cover${coverUrl?' has-image':''}"><small>LEITURAS / 2026</small><strong>${escapeHTML(title)}</strong><small>CAPA · DEMONSTRAÇÃO</small></span>
  </span></span>`;
  row.appendChild(slot);
  const item={slot,book:slot.querySelector('.b3d-book'),title};
  items.push(item); slot.onclick=()=>select(item);
});
function clearScrub(){items.forEach(i=>{i.slot.classList.remove('is-scrubbing');i.book.style.removeProperty('--ry');i.book.style.removeProperty('--rx')})}
function select(item){
  clearScrub();
  active=(active===item)?null:item;               // clicar no aberto fecha; clicar em outro troca
  items.forEach(i=>{const on=i===active;i.slot.classList.toggle('is-active',on);i.slot.setAttribute('aria-pressed',String(on))});
  const v=active?90:0; slider.value=v; out.textContent=v+'°';
}
// Inspetor: 0° = só lombada, 90° = capa de frente. Move o mesmo prisma, sem trocar de face.
slider.addEventListener('input',()=>{
  if(!active) select(items[7]);
  const p=Number(slider.value)/90;
  active.slot.classList.add('is-scrubbing');
  active.book.style.setProperty('--ry',(90-(90-OPEN_RY)*p)+'deg');
  active.book.style.setProperty('--rx',(OPEN_RX*p)+'deg');
  out.textContent=slider.value+'°';
});
document.getElementById('inspectSample').onclick=()=>{if(active!==items[7])select(items[7]);else{clearScrub();slider.value=90;out.textContent='90°'}};
document.getElementById('resetShelf').onclick=()=>{if(active)select(active)};
const env=document.getElementById('demoEnvelope');function flip(){env.classList.toggle('open');env.setAttribute('aria-pressed',String(env.classList.contains('open')))}env.onclick=flip;env.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}};document.getElementById('resetEnvelope').onclick=()=>{env.classList.remove('open');env.setAttribute('aria-pressed','false')}})();
