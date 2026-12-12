const fs = require('fs'), path = require('path');
const app = p => path.resolve(__dirname, '../../fff-app', p);
const A = require(app('avatar.js'));
const idx = fs.readFileSync(app('index.html'), 'utf8');
// Logo vigente: el mismo bloque de símbolos que usa la app («FFF. elegante v2»).
const defs = idx.match(/<!-- Brand symbols[^>]*-->\s*(<svg[\s\S]*?<\/svg>)/)[1];
const size = (s, w) => s.replace('<svg ', `<svg width="${w}" `);
let html = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');
html = html.replace('{{AVATAR}}', size(A.svg({ color: 'laguna', top: 'playera' }), 260))
           .replace('{{HUESITO}}', size(A.huesito('feliz'), 200))
           .replace('{{BRAND_DEFS}}', defs);
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('ok');
