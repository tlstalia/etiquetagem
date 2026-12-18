// Copia as bibliotecas (pdf-lib e pdf.js) para public/vendor, para o site não depender de CDN.
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, '..', 'public', 'vendor');
fs.mkdirSync(out, { recursive: true });
const nm = path.join(__dirname, '..', 'node_modules');
fs.copyFileSync(path.join(nm, 'pdf-lib/dist/pdf-lib.min.js'), path.join(out, 'pdf-lib.min.js'));
for (const f of ['pdf.min.mjs', 'pdf.worker.min.mjs']) fs.copyFileSync(path.join(nm, 'pdfjs-dist/build', f), path.join(out, f));
for (const d of ['standard_fonts', 'wasm']) fs.cpSync(path.join(nm, 'pdfjs-dist', d), path.join(out, d), { recursive: true });
