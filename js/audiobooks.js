/* Audiobooks: votação com placar, player com o meu texto e faixa de comparações */
(function () {
/* =====================================================================
   DADOS — é só mexer aqui
   ===================================================================== */
// o meu texto, que vai acendendo palavra por palavra no player
const TEXTO = 'No fim do dia, nem sempre sobrava disposição pra abrir um livro. Mas dava pra ouvir na academia, cozinhando e, principalmente, nas faxinas de domingo. Meu recorde com certeza foi num domingo!\n\nAinda prefiro ler com calma, grifar e fazer anotações. Mas vejo como jeitos diferentes de aproveitar um livro, e cada um tem seu valor.';
const RESPOSTA = {
  conta: 'Concordamos. Pra mim, conta. E conta muito.',
  nao: 'Respeito, mas discordo. Pra mim, conta. E conta muito.'
};
const COMPARACOES = ['5 dias e meio', '179 episódios de série', '67 filmes', '8.083 minutos'];
const MIN_VOTOS = 1;                // o placar aparece desde o primeiro voto (pedido dela, 21/12)
const EXEMPLO = { conta: 31, nao: 12 }; // só enquanto a planilha não estiver ligada
const MS_POR_PALAVRA = 260;
const ATRASO_SELO = 600;            // quanto tempo depois de o player aparecer na tela o selo da faxina entra (ms)

const raiz = document.getElementById('audiobooks'); if (!raiz) return;
const $ = s => raiz.querySelector(s);
const URL_PLANILHA = window.PLANILHA_URL || '';

/* ---- faixa ---- */
const volta = `134h43 <i>é o mesmo que</i> ${COMPARACOES.join(' <i>ou</i> ')} <i>·</i> `;
$('.au-faixa div').innerHTML = volta + volta;

/* ---- votação ---- */
const CHAVE = 'audiobook-voto-2026';
const guarda = { ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } },
                 salvar(v) { try { v ? localStorage.setItem(CHAVE, v) : localStorage.removeItem(CHAVE); } catch (e) {} } };
/* ---- ordem: votação → player → selo ----
   o player só aparece depois do voto; o selo entra alguns segundos depois que o player fica visível na tela */
const player = $('.au-player'), faixa = $('.au-faixa'), selo = $('.au-selo');
let seloTimer = null;
function abrePlayer(rolar) {
  if (!player.hidden) return;
  // a faixa das comparações faz parte do player: aparece junto com ele
  // a faixa das comparações faz parte do player: aparece junto com ele (o big number fica sempre visível)
  [player, faixa].forEach(el => { el.hidden = false; el.classList.add('au-entra'); });
  if (rolar) setTimeout(() => player.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 250);
  // o relógio do selo só começa quando o player está mesmo à vista (quem já votou pode chegar rolando depois)
  if (!('IntersectionObserver' in window)) { chamaSelo(); return; }
  const olho = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { olho.disconnect(); chamaSelo(); } }, { threshold: .2 });
  olho.observe(player);
}
function chamaSelo() {
  if (seloTimer || selo.classList.contains('on')) return;
  seloTimer = setTimeout(() => selo.classList.add('on'), ATRASO_SELO);
}

const area = $('.au-voto'), barra = $('.au-barra'), s = $('.au-s'), n = $('.au-n');
let votos = URL_PLANILHA ? { conta: 0, nao: 0 } : { ...EXEMPLO }, meu = guarda.ler();

function placar() {
  const total = votos.conta + votos.nao;
  $('.au-resp').textContent = RESPOSTA[meu] || '';
  s.classList.toggle('meu', meu === 'conta'); n.classList.toggle('meu', meu === 'nao');
  if (total < MIN_VOTOS) {
    // zerado com um voto guardado = a planilha ainda não respondeu (ou foi zerada): não inventa "primeiro voto"
    barra.hidden = true;
    $('.au-total').textContent = meu ? '' : total <= 1 ? 'primeiro voto!' : `${total} votos até agora`;
    return;
  }
  barra.hidden = false;
  const ps = Math.round(votos.conta / total * 100), pn = 100 - ps;
  s.textContent = `${ps}% conta`; n.textContent = `${pn}% não`;
  // com 100% de um lado, o outro lado some e a barra fica inteira de uma cor só
  s.style.display = ps ? '' : 'none'; n.style.display = pn ? '' : 'none';
  s.style.flexBasis = '50%'; n.style.flexBasis = '50%';
  requestAnimationFrame(() => requestAnimationFrame(() => { s.style.flexBasis = ps + '%'; n.style.flexBasis = pn + '%'; }));
  $('.au-total').textContent = total === 1 ? '1 voto' : `${total} votos`;
}
// cada clique ganha um número: só a resposta do clique mais recente mexe no placar,
// e a leitura inicial da planilha não apaga um voto que já foi dado nesta visita (22/12)
let ultimo = 0;
async function envia(v, antes) {
  if (!URL_PLANILHA) return;
  const eu = ++ultimo;
  try {
    const r = await fetch(URL_PLANILHA, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ tipo: 'voto', v, antes }) });
    const j = await r.json();
    if (eu === ultimo && j.ok && j.votos) { votos = j.votos; placar(); return; }
  } catch (e) {}
  // sem resposta confiável: mantém a conta local e confere a planilha de novo daqui a pouco
  if (eu === ultimo) setTimeout(() => { if (eu === ultimo) le(eu); }, 2500);
}
function le(eu) {
  return fetch(URL_PLANILHA, { cache: 'no-store' }).then(r => r.json()).then(j => {
    if (!j.votos || eu !== ultimo) return;
    votos = j.votos;
    // voto guardado neste aparelho que a planilha não tem mais (ela zerou os votos): volta os botões (22/12)
    if (eu === 0 && meu && !(votos[meu] > 0)) { meu = null; guarda.salvar(null); area.classList.remove('votou'); placar(); return; }
    if (meu) { placar(); if (eu === 0) abrePlayer(false); }
  }).catch(() => { if (eu === 0 && meu === guarda.ler() && meu) abrePlayer(false); });
}
let antes = null;
$('.au-botoes').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const v = b.dataset.v;
  if (antes !== v) { votos[v]++; if (antes) votos[antes] = Math.max(0, votos[antes] - 1); envia(v, antes); }
  meu = v; antes = null; guarda.salvar(v);
  area.classList.add('votou'); placar(); abrePlayer(true);
});
$('.au-mudar').addEventListener('click', () => {
  antes = meu; meu = null; area.classList.remove('votou');
  area.querySelector('.au-botoes button').focus();
});
// quem já votou antes vê o voto e o player direto; com a planilha ligada, o player espera ela confirmar o voto
if (meu) { area.classList.add('votou'); placar(); if (!URL_PLANILHA) abrePlayer(false); }
if (URL_PLANILHA) le(0);  // se a pessoa votar antes de a planilha responder, essa leitura é ignorada

/* ---- player ---- */
const leg = $('.au-leg'), play = $('.au-play'), prog = $('.au-progresso i');
// parágrafos separados por linha em branco (\n\n)
leg.innerHTML = TEXTO.split('\n\n').map(par => par.split(' ').map(p => `<span>${p.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</span>`).join(' ')).join('<br><br>');
const palavras = [...leg.children];
const minutos = Math.max(1, Math.round(palavras.length * MS_POR_PALAVRA / 60000));
$('.au-rot').textContent = `faixa bônus · ${minutos} min`;
const PLAY = '<svg viewBox="0 0 24 24"><path d="M6 3l15 9-15 9z"/></svg>', PAUSA = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
let pos = 0, timer = null;
function pinta() {
  palavras.forEach((w, i) => w.className = i < pos ? 'dito' : i === pos ? 'agora' : '');
  prog.style.width = (pos / palavras.length * 100) + '%';
}
function para() { clearInterval(timer); timer = null; play.innerHTML = PLAY; play.setAttribute('aria-label', 'Tocar'); }
play.addEventListener('click', () => {
  if (timer) { para(); return; }
  if (pos >= palavras.length) { pos = 0; pinta(); }
  play.innerHTML = PAUSA; play.setAttribute('aria-label', 'Pausar');
  timer = setInterval(() => { pos++; pinta(); if (pos >= palavras.length) para(); }, MS_POR_PALAVRA);
});
})();
