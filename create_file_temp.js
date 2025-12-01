const fs = require('fs');
fs.mkdirSync('src', { recursive: true });
fs.writeFileSync('src/abc.txt', '');
console.log('File created: src/abc.txt');
