const fs = require('fs');
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b] = input;
a = Number(a);
b = Number(b);
let result = "";
for(let i = b; i >= a; i--) result += `${i} `;
console.log(result);