const fs = require('fs');
const input = fs.readFileSync(0).toString().trim();
let score = Number(input);
const grade = score === 100 ? 'pass' : 'failure';
console.log(grade);
