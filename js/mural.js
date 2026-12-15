/* Mural de recomendações: quem visita deixa um livro e ganha um selinho com a sua inicial */
(function () {
// o endereço da planilha fica em js/config.js (passo a passo no README).
// Enquanto estiver vazio, o mural mostra exemplos e só guarda no navegador de quem está testando.
const MURAL_URL = window.PLANILHA_URL || '';

// combinações de fundo e letra, na ordem em que as pessoas chegam
const CORES = [
  ['#C6F432', '#171719'], ['#D4112E', '#F2F2F0'], ['#1A2FA0', '#C6F432'], ['#F26122', '#171719'],
  ['#CBA6F7', '#171719'], ['#3A1C12', '#F26122'], ['#F2F2F0', '#D4112E'], ['#1A2FA0', '#F2F2F0'],
  ['#D4112E', '#CBA6F7'], ['#C6F432', '#1A2FA0'], ['#F26122', '#3A1C12'], ['#CBA6F7', '#1A2FA0'],
  ['#3A1C12', '#CBA6F7'], ['#F2F2F0', '#1A2FA0']
];
const GIROS = [-6, 4, -2, 7, -8, 2, 5, -4, 8, -3];
// recomendações de exemplo: só aparecem enquanto a planilha não estiver ligada
const EXEMPLOS = [
  { nome: 'Júlia', livro: 'O Avesso da Pele, Jeferson Tenório', porque: 'Você vai ficar dias pensando nele.' },
  { nome: '', livro: 'Torto Arado, Itamar Vieira Junior', porque: '' },
  { nome: 'Marcos', livro: 'Tudo É Rio, Carla Madeira', porque: 'Chorei no ônibus. Você também vai.' },
  { nome: 'Bia', livro: 'O Hobbit', porque: 'Pra quando a ressaca literária bater.' },
  { nome: 'Rafa', livro: 'Mrs. Dalloway, Virginia Woolf', porque: 'Difícil, mas tenho certeza de que você termina.' }
];

const raiz = document.getElementById('mural'); if (!raiz) return;
const $ = s => raiz.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const limpa = (v, n) => String(v || '').replace(/\s+/g, ' ').trim().slice(0, n);
const form = $('.mu-form'), selos = $('.mu-selos'), detalhe = $('.mu-detalhe'), status = $('.mu-status'), conta = $('.mu-conta');
let itens = [], escolhido = -1;

/* ---- guardar e ler ---- */
const CHAVE = 'mural-retrospectiva-2026';
let memoria = [];
const local = {
  ler() { try { return JSON.parse(localStorage.getItem(CHAVE) || '[]'); } catch (e) { return memoria; } },
  salvar(lista) { memoria = lista; try { localStorage.setItem(CHAVE, JSON.stringify(lista)); } catch (e) {} }
};
async function carrega() {
  if (!MURAL_URL) return EXEMPLOS.concat(local.ler());
  const r = await fetch(MURAL_URL, { cache: 'no-store' });
  const j = await r.json();
  return Array.isArray(j.itens) ? j.itens : [];
}
async function envia(item) {
  if (!MURAL_URL) { const l = local.ler(); l.push(item); local.salvar(l); return; }
  // text/plain evita a checagem extra do navegador, que o Apps Script não aceita
  const r = await fetch(MURAL_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ tipo: 'recomendacao' }, item)) });
  const j = await r.json();
  if (!j.ok) throw new Error(j.erro || 'falhou');
}

/* ---- desenho ---- */
const inicial = nome => (limpa(nome, 40).match(/[A-Za-zÀ-ÿ0-9]/) || ['A'])[0].toUpperCase();
const seloHTML = (it, i) => {
  const [bg, fg] = CORES[i % CORES.length];
  return `<span style="--bg:${bg};--fg:${fg}">${esc(inicial(it.nome))}</span>`;
};
function desenha(novo) {
  const n = itens.length;
  conta.textContent = n ? `${n} ${n === 1 ? 'recomendação' : 'recomendações'} no mural` : 'O mural';
  if (!n) { selos.innerHTML = '<p class="mu-vazio">Ainda ninguém. A primeira pode ser a sua.</p>'; return; }
  selos.innerHTML = itens.map((it, i) =>
    `<button type="button" role="listitem" class="mu-selo${i === novo ? ' novo' : ''}" style="--r:${GIROS[i % GIROS.length]}deg" aria-pressed="${i === escolhido}" aria-label="Recomendação de ${esc(limpa(it.nome, 40) || 'Anônimo')}" data-i="${i}">${seloHTML(it, i)}</button>`).join('');
  selos.classList.toggle('tem', escolhido >= 0);
}
function mostra(i) {
  escolhido = i;
  selos.querySelectorAll('.mu-selo').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
  selos.classList.add('tem');
  const it = itens[i];
  const livro = limpa(it.livro, 120), porque = limpa(it.porque, 400);
  detalhe.innerHTML = `<div class="mu-cartao"><span class="mu-selo" aria-hidden="true">${seloHTML(it, i)}</span><div>` +
    `<p class="mu-quem">${esc(limpa(it.nome, 40) || 'Anônimo')} recomenda</p>` +
    (livro ? `<p class="mu-livro">${esc(livro)}</p>` : `<p class="mu-livro">Um livro surpresa</p>`) +
    (porque ? `<p class="mu-porque">${esc(porque)}</p>` : '') + `</div></div>`;
}
selos.addEventListener('click', e => { const b = e.target.closest('.mu-selo'); if (b) mostra(+b.dataset.i); });

form.addEventListener('submit', async e => {
  e.preventDefault();
  const d = new FormData(form);
  if (limpa(d.get('site'), 10)) return; // campo invisível: só robô preenche
  const item = { nome: limpa(d.get('nome'), 40), livro: limpa(d.get('livro'), 120), porque: limpa(d.get('porque'), 400) };
  if (!item.nome && !item.livro && !item.porque) { status.textContent = 'Escreve pelo menos o livro.'; form.livro.focus(); return; }
  const btn = form.querySelector('button'); btn.disabled = true; status.textContent = 'Colando…';
  try {
    await envia(item);
    itens.push(item); escolhido = itens.length - 1;
    desenha(escolhido); mostra(escolhido);
    form.reset(); status.textContent = 'Colado. Obrigada!';
  } catch (err) {
    status.textContent = 'Não consegui colar agora. Tenta de novo daqui a pouco?';
  } finally { btn.disabled = false; }
});

desenha();
carrega().then(l => { itens = l.filter(it => it && (it.nome || it.livro || it.porque)); desenha(); }).catch(() => { conta.textContent = 'O mural'; selos.innerHTML = '<p class="mu-vazio">O mural não carregou agora.</p>'; });
})();
