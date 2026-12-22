(function () {
  // ============ DADOS: edite aqui ============
  // cores da paleta, as mesmas das categorias no calendário do mês
  // rótulo, porcentagem (não precisa somar 100: o gráfico normaliza) e cor da fatia
  // 33 livros lidos em 2026 (planilha leituras_2026). pct = nº de livros; o gráfico calcula o %
  // imagem (opcional): link da foto que preenche a fatia, ex.: imagem: '/img/ficcao.jpg'.
  // Se qualquer fatia tiver foto, todos os textos vão para fora do leque.
  // foco: [x, y] (0 a 1) = ponto da foto a centralizar na fatia; zoom: aproxima a foto (ex.: 1.5)
  // ordem: as fatias de ficção primeiro (lado esquerdo do leque), depois as de não ficção (lado direito).
  // Gêneros principais do registro consolidado (Leituras_2026_consolidado.md). A nota 58% x 42% fica no index.html.
  const DADOS = [
    { rotulo: 'Ficção literária', pct: 10, cor: '#FCA47E', imagem: 'imagens/generos/ficcao_literaria.webp?v=20261214-2', foco: [.35, .38], zoom: 1 }, // Desumanização, Capitães da Areia, Diário do Subsolo, A Cabeça do Santo, Um Sopro de Vida, O Nariz, Vamos Comprar um Poeta, Dieta da Poesia, A Estrada, As Intermitências da Morte
    { rotulo: 'Terror, fantasia e mistério', pct: 5, cor: '#7DEBDD', imagem: 'imagens/generos/terror_misterio_fantasia.webp?v=20261214-2', foco: [.32, .44], zoom: 1.5 }, // A Cor que Caiu do Espaço, Drácula, A Lâmina Mais Cortante, Fausto, E Não Sobrou Nenhum
    { rotulo: 'Ficção científica', pct: 4, cor: '#91A1F8', imagem: 'imagens/generos/distopia.webp?v=20261214-2' }, // O Conto da Aia, Blade Runner, Eu que Nunca Conheci os Homens, Duna
    { rotulo: 'Humanidades', pct: 6, cor: '#FA8092', imagem: 'imagens/generos/sociedade.webp?v=20261214-2', foco: [.6, .45], zoom: 1.4 }, // Sapiens, E Eu Não Sou uma Mulher?, Conversas sobre Política, Sociedade do Cansaço, O Animal Social, A Coragem de Envelhecer
    { rotulo: 'Teologia', pct: 5, cor: '#C6F432', imagem: 'imagens/generos/fe_crista.webp?v=20261214-2' }, // A Arte e a Bíblia, Em Guarda, Até que Nada Mais Importe, O Deus Pródigo, O Deus que Destrói Sonhos
    { rotulo: 'Métodos e estratégias', pct: 3, cor: '#CBA6F7', imagem: 'imagens/generos/comportamento_carreira.webp?v=20261214-2', foco: [.42, .72], zoom: 1.6 }, // Guia Prático do Eneagrama, Storytelling com Dados, A Arte da Guerra
  ];
  const COR_CAPA  = '#171719';
  const COR_PAG   = '#F2F2F0';
  const COR_LINHA = '#171719';
  const COR_TEXTO = '#171719';
  const DURACAO   = 1500;
  const ATRASO_FOTO = 0;
  const FADE_FOTO   = 450;
  const MODO_AJUSTE = false;
  const ESPESSURA_CAPA = 6;
  const IRREGULAR = 1;
  const SEMENTE   = 7;
  // ==========================================
  // fotos monocromáticas na cor da fatia (sombras em carvão, luzes na cor) e porcentagem em cima das fatias no celular
  const raizes = document.querySelectorAll('.livro-leque');
  const raiz = raizes[raizes.length - 1];
  const btn = raiz.querySelector('.livro-leque__btn'), svg = raiz.querySelector('svg');
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); (parent || svg).appendChild(e); return e; };
  const CX = 450, CY = 488, R = 340, T = 104;
  const PAG_PONTA = 6, PAG_MEIO = 7;
  let sem = SEMENTE * 9301 + 49297;
  const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
  const ANG_PONTA = 5, ANG_MEIO = 6;
  const total = DADOS.reduce((s, d) => s + Math.max(0, d.pct), 0) || 1;
  const livre = 180 - 2 * ANG_PONTA - (DADOS.length - 1) * ANG_MEIO;
  const linhas = [], macos = [], fatias = [];
  let ang = 180;
  function maco(n, larg, capaIni, capaFim) {
    const ini = linhas.length;
    n = Math.max(3, n + Math.round((rnd() * 2 - 1) * IRREGULAR));
    const pos = [0, 1], fase = .6 + rnd() * 1.2;
    for (let j = 1; j < n - 1; j++) pos.push(Math.min(1, Math.max(0, (j + (rnd() - .5) * .8 * IRREGULAR) / (n - 1))));
    pos.sort((a, b) => a - b);
    pos.forEach((f, j) => {
      const capa = (capaIni && j === 0) || (capaFim && j === n - 1);
      const varia = capa ? 0 : ((Math.sin(f * Math.PI * fase + fase) * .018) + (rnd() - .5) * .012 - .01) * IRREGULAR;
      linhas.push({ a: ang - larg * f, capa, varia });
    });
    ang -= larg;
    macos.push([ini, linhas.length - 1]);
  }
  maco(PAG_PONTA + 1, ANG_PONTA, true, false);
  DADOS.forEach((d, k) => {
    const esq = linhas.length - 1;
    ang -= livre * Math.max(0, d.pct) / total;
    if (k < DADOS.length - 1) maco(PAG_MEIO, ANG_MEIO); else maco(PAG_PONTA + 1, ANG_PONTA, false, true);
    fatias.push(Object.assign({}, d, { esq, dir: macos[macos.length - 1][0] }));
  });
  const N = linhas.length;
  const rad = g => g * Math.PI / 180;
  // Livro deitado na mesa: fechado, as páginas ficam empilhadas na horizontal (lombada à esquerda).
  // Ao abrir, a capa de cima vira para a esquerda e as páginas vão atrás, formando o leque.
  const ATRASO_PAG = .38; // quanto a última página espera a capa (0 a 1)
  const passo = (i, t) => { const d = (linhas[i].a / 180) , ini = (1 - d) * ATRASO_PAG;
    const x = Math.min(1, Math.max(0, (t - ini) / (1 - ATRASO_PAG))); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function geo(i, t) {
    const L = linhas[i], k = passo(i, t);
    const pilha = (1 - i / (N - 1)) * T * (1 - k);          // altura na pilha (capa de cima no topo)
    const a = L.a * k, len = L.capa ? R + 12 : R * (1 + L.varia * k);
    const bx = CX - R / 2 * (1 - t), by = CY - pilha;        // o livro fechado fica centralizado e desliza ao abrir
    return { bx, by, fx: bx + Math.cos(rad(a)) * len, fy: by - Math.sin(rad(a)) * len, a, len: L.capa ? R : len };
  }
  const ponta = (g, r) => [g.bx + Math.cos(rad(g.a)) * r, g.by - Math.sin(rad(g.a)) * r];
  const papel = (G, a, b) => { let d = `M${G[a].bx},${G[a].by}`;
    for (let i = a; i <= b; i++) { const [x, y] = G[i].len === undefined ? [G[i].fx, G[i].fy] : ponta(G[i], G[i].len); d += ` L${x},${y}`; }
    return d + ` L${G[b].bx},${G[b].by} Z`; };
  const cunha = (g1, g2, r) => { const [x1, y1] = ponta(g1, r), [x2, y2] = ponta(g2, r);
    return `M${g1.bx},${g1.by} L${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2} L${g2.bx},${g2.by} Z`; };
  const g = el('g', { class: 'livro-leque__lift' });
  const COM_FOTO = fatias.some(f => f.imagem);
  const uid = 'll' + Math.random().toString(36).slice(2, 8);
  const defs = el('defs', {});
  const sFatias = fatias.map(f => el('path', { fill: f.cor }, g));
  const sFotos = fatias.map((f, k) => {
    if (!f.imagem) return null;
    const clip = el('clipPath', { id: `${uid}-${k}` }, defs), forma = el('path', {}, clip);
    const a1 = linhas[f.esq].a, a2 = linhas[f.dir].a, angs = [a1, a2].concat([90, 180, 0].filter(a => a < a1 && a > a2));
    const xs = [CX].concat(angs.map(a => CX + Math.cos(rad(a)) * R)), ys = [CY].concat(angs.map(a => CY - Math.sin(rad(a)) * R));
    const bx = Math.min(...xs), by = Math.min(...ys), bw = Math.max(...xs) - bx, bh = Math.max(...ys) - by;
    const m = (a1 + a2) / 2, mx = CX + Math.cos(rad(m)) * R * .6, my = CY - Math.sin(rad(m)) * R * .6;
    const img = el('image', { href: f.imagem, preserveAspectRatio: 'none', 'clip-path': `url(#${uid}-${k})`, opacity: 0 }, g);
    {
      const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
      const lum = c => .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
      let esc = hx('#171719'), cl = hx(f.cor);
      if (lum(cl) < .22) { esc = cl; cl = hx("#F2F2F0"); } // cor muito escura (cobalto): a cor vira a sombra e o claro vira a luz
      const fl = el('filter', { id: `${uid}-d${k}`, 'color-interpolation-filters': 'sRGB' }, defs);
      el('feColorMatrix', { type: 'saturate', values: 0 }, fl);
      const ct = el('feComponentTransfer', {}, fl);
      ['R', 'G', 'B'].forEach((c, j) => el('feFunc' + c, { type: 'table', tableValues: `${esc[j]} ${esc[j]} ${cl[j]} ${cl[j]}` }, ct));
      img.setAttribute('filter', `url(#${uid}-d${k})`);
    }
    img.style.transition = `opacity ${FADE_FOTO}ms ease`;
    g.insertBefore(img, sFatias[k].nextSibling);
    const foto = { img, forma, f, z: f.zoom || 1, fx: (f.foco || [.5, .5])[0], fy: (f.foco || [.5, .5])[1], iw: bw, ih: bh,
      posiciona() {
        this.z = Math.max(1, this.z);
        const esc = Math.max(bw / this.iw, bh / this.ih) * this.z, w = this.iw * esc, h = this.ih * esc;
        const x = Math.min(bx, Math.max(bx + bw - w, mx - this.fx * w)), y = Math.min(by, Math.max(by + bh - h, my - this.fy * h));
        this.fx = (mx - x) / w; this.fy = (my - y) / h;
        Object.entries({ x, y, width: w, height: h }).forEach(([k2, v]) => img.setAttribute(k2, v));
        this.w = w; this.h = h;
      } };
    const pre = new Image();
    pre.onload = () => { foto.iw = pre.naturalWidth; foto.ih = pre.naturalHeight; foto.posiciona(); };
    pre.src = f.imagem; foto.posiciona();
    return foto;
  });
  const sMacos  = macos.map(() => el('path', { fill: COR_PAG }, g));
  const sLinhas = linhas.map(L => el('line', L.capa
    ? { stroke: COR_CAPA, 'stroke-width': ESPESSURA_CAPA, 'stroke-linecap': 'butt' }
    : { stroke: COR_LINHA, 'stroke-width': 1.2 }, g));
  const sLombada = el('path', { fill: 'none', stroke: COR_CAPA, 'stroke-width': ESPESSURA_CAPA, 'stroke-linecap': 'round' }, g);
  function quebra(t, rotulo, lim) {
    t.querySelectorAll('.livro-leque__txt').forEach(n => n.remove());
    rotulo.split(' ').reduce((acc, w) => { const u = acc[acc.length - 1];
      if (u && (u + ' ' + w).length <= lim) acc[acc.length - 1] = u + ' ' + w; else acc.push(w); return acc; }, [])
      .forEach((l, j) => { el('text', { class: 'livro-leque__txt', y: 16 + j * 15 }, t).textContent = l; });
  }
  const sRotulos = fatias.map(f => {
    const t = el('g', { opacity: 0, 'text-anchor': 'middle', fill: COR_TEXTO }, g);
    quebra(t, f.rotulo, 20);
    return t;
  });
  const MARGEM = 2.5;
  const posRotulos = fatias.map((f, k) => {
    let caixa = sRotulos[k].getBBox();
    const esqA = linhas[f.esq].a - MARGEM, dirA = linhas[f.dir].a + MARGEM;
    const meio = (linhas[f.esq].a + linhas[f.dir].a) / 2, c = Math.cos(rad(meio)), sn = Math.sin(rad(meio));
    const cabe = (px, py) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].every(([sx, sy]) => {
      const x = px + sx * caixa.width / 2 - CX, y = CY - (py + sy * caixa.height / 2);
      const a = Math.atan2(y, x) * 180 / Math.PI;
      return y > 0 && a > dirA && a < esqA && Math.hypot(x, y) < R - 14;
    });
    for (const lim of COM_FOTO ? [] : [20, 12, 9]) {
      quebra(sRotulos[k], f.rotulo, lim); caixa = sRotulos[k].getBBox();
      for (let r = R * .45; r <= R * .85; r += R * .02) {
        const px = CX + c * r, py = CY - sn * r;
        if (cabe(px, py)) return { anchor: 'middle', x: px - (caixa.x + caixa.width / 2), y: py - (caixa.y + caixa.height / 2) };
      }
    }
    quebra(sRotulos[k], f.rotulo, 20); caixa = sRotulos[k].getBBox();
    const r = R + 26, dy = -caixa.height / 2 * (1 + sn) - caixa.y;
    return { anchor: Math.abs(c) < .3 ? 'middle' : c > 0 ? 'start' : 'end', x: CX + c * r, y: CY - sn * r + dy };
  });
  posRotulos.forEach((p, k) => {
    sRotulos[k].setAttribute('text-anchor', p.anchor);
    sRotulos[k].setAttribute('transform', `translate(${p.x},${p.y})`);
  });
  // porcentagem em cima de cada fatia, girada na direção dela (só aparece no celular)
  fatias.forEach(f => {
    const hx2 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), c2 = hx2(f.cor);
    const escura = .2126 * c2[0] + .7152 * c2[1] + .0722 * c2[2] < .3;
    const a1 = linhas[f.esq].a, a2 = linhas[f.dir].a, m = (a1 + a2) / 2;
    const txt = (f.pct / total * 100).toLocaleString('pt-BR', { maximumFractionDigits: 0 }) + '%';
    const n = el('g', { class: 'livro-leque__num' + (escura ? ' is-escura' : '') }, g);
    const r = R * .74, x = CX + Math.cos(rad(m)) * r, y = CY - Math.sin(rad(m)) * r;
    const tx = el('text', { x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', stroke: f.cor, transform: `rotate(${m > 90 ? 180 - m : -m} ${x} ${y})` }, n);
    tx.textContent = txt;
  });
  // legenda grande, usada no celular
  const legenda = document.createElement('ol');
  legenda.className = 'livro-leque__legenda';
  legenda.innerHTML = fatias.map((f, k) => `<li><button type="button" data-k="${k}" aria-pressed="false"><span class="livro-leque__foto" style="background-image:url('${f.imagem || ''}');background-color:${f.cor};filter:url(#${uid}-d${k})"></span><b>${(f.pct / total * 100).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}%</b><span>${f.rotulo}</span></button></li>`).join('');
  raiz.appendChild(legenda);
  // tocar numa linha da legenda destaca a fatia correspondente no leque
  let destaque = -1;
  function destaca(k) {
    destaque = destaque === k ? -1 : k;
    fatias.forEach((f, i) => {
      const apaga = destaque >= 0 && i !== destaque;
      [sFatias[i], sFotos[i] && sFotos[i].img].forEach(n => n && n.toggleAttribute('data-apagado', apaga));
    });
    legenda.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.k === destaque)));
    legenda.classList.toggle('tem-destaque', destaque >= 0);
  }
  legenda.addEventListener('click', e => { const b = e.target.closest('button[data-k]'); if (b) destaca(+b.dataset.k); });
  // no celular, o desenho fecha o enquadramento no leque para ele ficar grande
  const vbOriginal = svg.getAttribute('viewBox'), celular = matchMedia('(max-width:700px)');
  // no computador, com o livro fechado, o desenho recorta só o livro (sem o vão reservado para o leque)
  // e as porcentagens de ficção e não ficção aparecem dos lados, como prévia (CSS: .livro-leque[data-fechado])
  // o enquadramento acompanha a abertura: recorta só o livro fechado e vai abrindo até mostrar o leque inteiro,
  // no mesmo ritmo da animação (sem pulo). No computador o livro também cresce na linha [58% | livro | 42%].
  const VB_FECHADO = [250, 380, 420, 150], VB_FECHADO_CEL = [206, 372, 480, 130];
  const VB_ABERTO = vbOriginal.split(/[ ,]+/).map(Number), VB_ABERTO_CEL = [CX - R - 18, CY - R - 24, 2 * R + 36, R + 40];
  let aberto = false;
  const fn = raiz.querySelector('.leque-fn');
  function enquadra(t) {
    let s = Math.max(0, Math.min(1, (t - .1) / .9));  // a capa levantando no hover não mexe no enquadramento
    s = 1 - (1 - s) * (1 - s);  // abre o enquadramento um pouco à frente da capa, para ela não sair do quadro
    const a = celular.matches ? VB_FECHADO_CEL : VB_FECHADO, b = celular.matches ? VB_ABERTO_CEL : VB_ABERTO;
    svg.setAttribute('viewBox', a.map((v, i) => (v + (b[i] - v) * s).toFixed(2)).join(' '));
    // no computador o livro cresce no meio da seção, e o 58% / 42% embaixo dele acompanha a largura
    const larg = celular.matches ? '' : `calc(min(360px, 30vw) + (min(900px, 60vw) - min(360px, 30vw)) * ${s.toFixed(4)})`;
    btn.style.width = larg; if (fn) fn.style.width = larg && `max(520px, ${larg})`;
  }
  celular.addEventListener('change', () => enquadra(t));
  function desenha(t) {
    enquadra(t);
    const G = linhas.map((_, i) => geo(i, t));
    G.forEach((p, i) => { const s = sLinhas[i]; if (!linhas[i].capa) s.setAttribute('stroke-opacity', .22 + .78 * passo(i, t)); s.setAttribute('x1', p.bx); s.setAttribute('y1', p.by); s.setAttribute('x2', p.fx); s.setAttribute('y2', p.fy); });
    macos.forEach(([a, b], k) => sMacos[k].setAttribute('d', papel(G, a, b)));
    fatias.forEach((f, k) => {
      sFatias[k].setAttribute('d', cunha(G[f.esq], G[f.dir], R));
      sFatias[k].setAttribute('opacity', Math.min(1, t * 1.6));
      if (sFotos[k]) sFotos[k].forma.setAttribute('d', cunha(G[f.esq], G[f.dir], R));
      sRotulos[k].setAttribute('opacity', Math.max(0, (t - .8) / .2));
    });
    const top = G[0], base = G[N - 1], curva = 16 * (1 - t) + 4;
    sLombada.setAttribute('d', `M${top.bx},${top.by} C${top.bx - curva},${top.by} ${base.bx - curva},${base.by} ${base.bx},${base.by}`);
  }
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t = 0, alvo = 0, raf = 0, inicio = 0, de = 0, duracaoAtual = DURACAO;
  function anima(now) {
    if (!inicio) inicio = now;
    const p = reduz ? 1 : Math.min(1, (now - inicio) / duracaoAtual);
    t = de + (alvo - de) * ease(p);
    desenha(t);
    if (alvo === 1 && p >= .85 && !fotosPedidas) { fotosPedidas = true; timerFoto = setTimeout(() => mostraFotos(true), reduz ? 0 : ATRASO_FOTO); }
    if (p < 1) raf = requestAnimationFrame(anima);
  }
  let timerFoto = 0, fotosPedidas = false;
  function mostraFotos(on) {
    clearTimeout(timerFoto);
    sFotos.forEach(f => { if (!f) return;
      f.img.style.transition = `opacity ${on ? FADE_FOTO : 150}ms ease`;
      f.img.style.opacity = on ? 1 : 0; });
  }
  function vaiPara(v, dur) { alvo = v; de = t; inicio = 0; duracaoAtual = dur; cancelAnimationFrame(raf); raf = requestAnimationFrame(anima); }
  btn.addEventListener('click', () => {
    aberto = !aberto;
    mostraFotos(false); fotosPedidas = false;
    btn.classList.toggle('is-open', aberto); raiz.classList.toggle('is-aberto', aberto); if (!aberto && destaque >= 0) destaca(destaque);
    btn.setAttribute('aria-pressed', String(aberto));
    btn.setAttribute('aria-label', aberto ? 'Fechar o livro' : 'Abrir o livro e ver o gráfico');
    vaiPara(aberto ? 1 : 0, DURACAO);
    // no celular, ao abrir, já começa a rolar junto com a abertura até as porcentagens de ficção e não ficção caberem na tela
    if (aberto && celular.matches) {
      const fn = raiz.querySelector('.leque-fn'), caixa = svg.getBoundingClientRect();
      const cresce = caixa.width * VB_ABERTO_CEL[3] / VB_ABERTO_CEL[2] - caixa.height;
      const falta = fn ? fn.getBoundingClientRect().bottom + cresce + 20 - window.innerHeight : 0;
      if (falta > 0) window.scrollBy({top: falta, behavior: reduz ? 'auto' : 'smooth'});
    } else if (aberto) {  // no computador, rola junto até o leque aberto e o 58% / 42% caberem na tela
      const caixa = btn.getBoundingClientRect(), larg = Math.min(900, innerWidth * .6);
      const cresce = larg * VB_ABERTO[3] / VB_ABERTO[2] - caixa.height;
      const falta = (fn ? fn.getBoundingClientRect().bottom : caixa.bottom) + cresce + 24 - window.innerHeight;
      if (falta > 0) window.scrollBy({top: Math.min(falta, caixa.top - 16), behavior: reduz ? 'auto' : 'smooth'});
    }
  });
  // ao passar o mouse, a capa levanta um pouquinho
  btn.addEventListener('pointerenter', e => { if (!aberto && e.pointerType === 'mouse' && !reduz) vaiPara(.07, 380); });
  btn.addEventListener('pointerleave', () => { if (!aberto && !reduz) vaiPara(0, 380); });
  desenha(0);
  if (MODO_AJUSTE && sFotos.some(Boolean)) {
    const painel = document.createElement('pre');
    painel.style.cssText = 'font:12px/1.5 monospace;background:#fff;border:1px dashed #999;padding:10px;margin:8px 0 0;white-space:pre-wrap;user-select:all';
    raiz.appendChild(painel);
    const fmt = v => +v.toFixed(2);
    const mostra = () => { painel.textContent = 'Ajuste das fotos (copie para DADOS):\n' + sFotos.filter(Boolean)
      .map(o => `${o.f.rotulo}: foco: [${fmt(o.fx)}, ${fmt(o.fy)}], zoom: ${fmt(o.z)}`).join('\n'); };
    let arrastou = false;
    sFotos.forEach(o => { if (!o) return;
      o.img.style.cursor = 'move';
      o.img.addEventListener('pointerdown', ev => {
        ev.preventDefault(); arrastou = false;
        const ctm = svg.getScreenCTM(), x0 = ev.clientX, y0 = ev.clientY, fx0 = o.fx, fy0 = o.fy;
        const move = e => { arrastou = true;
          o.fx = fx0 - (e.clientX - x0) / ctm.a / o.w; o.fy = fy0 - (e.clientY - y0) / ctm.d / o.h; o.posiciona(); mostra(); };
        const solta = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', solta); };
        addEventListener('pointermove', move); addEventListener('pointerup', solta);
      });
      o.img.addEventListener('wheel', ev => { ev.preventDefault(); o.z *= ev.deltaY < 0 ? 1.08 : 1 / 1.08; o.posiciona(); mostra(); }, { passive: false });
    });
    btn.addEventListener('click', ev => { if (arrastou) { ev.stopImmediatePropagation(); arrastou = false; } }, true);
    setTimeout(mostra, 300);
  }
})();
// nota para quem leu Storytelling com Dados
(function () {
  var btn = document.querySelector('.cole__btn');
  var nota = document.getElementById('cole-nota');
  if (!btn || !nota) return;
  btn.addEventListener('click', function () {
    var abrir = nota.hidden;
    nota.hidden = !abrir;
    btn.setAttribute('aria-expanded', String(abrir));
  });
})();
