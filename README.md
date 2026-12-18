# Etiquetagem

Ferramenta web para **dividir uma etiqueta de envio + DACE em duas etiquetas separadas**, prontas para impressora térmica.

## O problema

Etiquetas de transportadoras/marketplaces (ex.: Correios via Manda Bem) vêm num único PDF A4 com duas partes empilhadas: a **etiqueta de envio** (em cima) e a **DACE – Declaração Auxiliar de Conteúdo Eletrônica** (embaixo). Impressoras de etiquetas (100×150 mm, por exemplo) costumam imprimir só a primeira metade, e o jeito era abrir no Paint, cortar na mão e mexer nas configurações de impressão.

## O que ela faz

1. Você sobe o PDF (ou imagem PNG/JPG, ou cola com Ctrl+V).
2. A ferramenta recorta a área útil e detecta sozinha o ponto de corte (a borda acima de "Declaração Auxiliar de Conteúdo"). Dá para ajustar num slider.
3. Gera **2 páginas**, uma por etiqueta, no tamanho do papel escolhido (100×150, 100×100, 80×100, A6, A4 ou personalizado), centralizadas e ampliadas.
4. Você **imprime** direto (o `@page` já sai com o tamanho certo) ou **baixa** o PDF de 2 páginas (vetorial, códigos de barras nítidos).

## Privacidade

Tudo roda **no navegador**. Não existe backend, banco ou armazenamento: o arquivo não é enviado a servidor nenhum, nada vai para localStorage/cookies, e tudo some ao imprimir, baixar ou atualizar a página.

## Rodando / publicando

Site estático (pasta `public/`), sem build. Bibliotecas ([pdf-lib](https://pdf-lib.js.org/) e [pdf.js](https://mozilla.github.io/pdf.js/)) já estão em `public/vendor/`.

```bash
npm install && npm run vendor   # só se quiser atualizar as bibliotecas
npm run dev                     # http://localhost:8123
vercel --prod                   # publicar
```

## Dica de impressão

Na janela de impressão: impressora de etiquetas, escala 100%, margens nenhuma, e papel do mesmo tamanho escolhido na ferramenta.
