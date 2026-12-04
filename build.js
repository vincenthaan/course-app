// src 파일들을 순서대로 이어 붙여 public/index.html 한 장을 만듭니다. (외부 패키지 없음)
const fs = require('fs');
const order = ['head.html', 'slots.js', 'fields.js', 'co.js', 'desc.js', 'careers.js', 'tail.html'];
const out = order.map(f => fs.readFileSync('src/' + f, 'utf8')).join('');
fs.mkdirSync('public', { recursive: true });
fs.writeFileSync('public/index.html', out);
console.log('built public/index.html', out.length, 'bytes');
