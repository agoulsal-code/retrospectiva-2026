# retrospectiva-2026
## Mural de recomendações

As recomendações deixadas no site ficam numa planilha do Google. Para ligar:

1. Crie uma planilha nova (sheets.new) e dê um nome a ela.
2. Na planilha, vá em **Extensões > Apps Script**. Apague o que estiver lá, cole o conteúdo de `apps-script/mural.gs` e salve.
3. Clique em **Implantar > Nova implantação**. Em tipo, escolha **App da Web**. Em "Executar como", deixe **Eu**. Em "Quem pode acessar", escolha **Qualquer pessoa**. Clique em **Implantar** e autorize com a sua conta.
4. Copie o endereço que termina em `/exec` e cole em `js/config.js`, na linha `window.PLANILHA_URL = '';`. O mesmo endereço serve para o mural e para a votação dos audiobooks.

Para esconder uma recomendação sem apagar, escreva qualquer coisa na coluna **ocultar** da linha. Para apagar de vez, apague a linha.
Se mudar o código do Apps Script depois, use **Implantar > Gerenciar implantações > Editar > Nova versão**, para manter o mesmo endereço.

## Prévia do link (LinkedIn, WhatsApp)

A imagem da prévia é `imagens/og-capa.jpg` (1200 × 630). Depois de publicar o site, troque as duas ocorrências de `SITE` no `<head>` do `index.html` pelo endereço completo do site, sem barra no fim (ex.: `https://usuario.github.io/retrospectiva-2026`). O LinkedIn só mostra a imagem com o endereço completo.
Para conferir como a prévia aparece no LinkedIn, use o Post Inspector: https://www.linkedin.com/post-inspector/
