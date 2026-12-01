const fs = require('fs');
let input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b] = input;
a = Number(a);
b = Number(b);
const result = (a + b) / (a - b);
console.log(result.toFixed(2));