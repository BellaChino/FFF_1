const fs = require('fs'), path = require('path');
const A = require(path.resolve(__dirname, '../../fff-app/avatar.js'));
const size = (s, w) => s.replace('<svg ', `<svg width="${w}" `);
let html = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');
html = html.replace('{{AVATAR}}', size(A.svg({ color: 'laguna', top: 'playera' }), 260))
           .replace('{{HUESITO}}', size(A.huesito('feliz'), 200));
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('ok');
