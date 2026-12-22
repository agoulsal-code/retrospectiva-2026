/** @OnlyCurrentDoc */
/**
 * Planilha da retrospectiva 2026: mural de recomendações e votação dos audiobooks.
 * Cole este código no Apps Script da planilha (Extensões > Apps Script) e publique como app da web.
 * Aba "Recomendações": uma linha por recomendação. Para esconder uma sem apagar, escreva qualquer coisa na coluna "ocultar".
 * Aba "Votos": uma linha por voto. Quem muda de voto gera uma linha com peso -1 no voto antigo e +1 no novo.
 */
const ABA = 'Recomendações';
const ABA_VOTOS = 'Votos';

function aba_(nome, cabecalho) {
  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  let aba = planilha.getSheetByName(nome);
  if (!aba) {
    aba = planilha.insertSheet(nome);
    aba.appendRow(cabecalho);
  }
  return aba;
}
const recomendacoes_ = () => aba_(ABA, ['data', 'nome', 'livro', 'porque', 'ocultar']);
const votos_ = () => aba_(ABA_VOTOS, ['data', 'voto', 'peso']);

function contaVotos_() {
  const total = { conta: 0, nao: 0 };
  votos_().getDataRange().getValues().slice(1).forEach(l => {
    const v = String(l[1]);
    if (v in total) total[v] += Number(l[2]) || 0;
  });
  total.conta = Math.max(0, total.conta);
  total.nao = Math.max(0, total.nao);
  return total;
}

function doGet() {
  const itens = recomendacoes_().getDataRange().getValues().slice(1)
    .filter(l => !String(l[4]).trim())
    .map(l => ({ nome: String(l[1]), livro: String(l[2]), porque: String(l[3]) }));
  return json_({ itens: itens, votos: contaVotos_() });
}

function doPost(e) {
  const trava = LockService.getScriptLock();
  trava.waitLock(5000);
  try {
    const d = JSON.parse((e.postData && e.postData.contents) || '{}');
    if (d.tipo === 'voto') {
      const ok = v => v === 'conta' || v === 'nao';
      if (!ok(d.v)) return json_({ ok: false, erro: 'voto' });
      const aba = votos_(), agora = new Date();
      if (ok(d.antes) && d.antes !== d.v) aba.appendRow([agora, d.antes, -1]);
      if (d.antes !== d.v) aba.appendRow([agora, d.v, 1]);
      return json_({ ok: true, votos: contaVotos_() });
    }
    const limpa = (v, n) => String(v || '').replace(/\s+/g, ' ').trim().slice(0, n);
    // impede que um texto começando com = vire fórmula na planilha
    const texto = v => /^[=+\-@]/.test(v) ? "'" + v : v;
    const nome = limpa(d.nome, 40), livro = limpa(d.livro, 120), porque = limpa(d.porque, 400);
    if (!nome && !livro && !porque) return json_({ ok: false, erro: 'vazio' });
    recomendacoes_().appendRow([new Date(), texto(nome), texto(livro), texto(porque), '']);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, erro: String(err) });
  } finally {
    trava.releaseLock();
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
