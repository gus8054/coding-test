const fs = require('fs');
const input = fs.readFileSync(0).toString().trim().split(' ');
let [a, b] = input;
a = Number(a);
b = Number(b);
if(a > b) console.log(a * b);
else console.log(parseInt(b / a));