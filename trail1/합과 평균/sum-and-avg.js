const fs = require('fs');
const input  = fs.readFileSync(0).toString().trim().split(' ');
let [a, b] = input;
a = Number(a);
b = Number(b);
const sum = a + b;
const avg = sum / 2;
console.log(sum, avg.toFixed(1));