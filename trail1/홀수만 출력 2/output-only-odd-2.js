const fs = require('fs');
const input = fs.readFileSync(0).toString().trim().split(" ");
let [b, a] = input;
a = Number(a);
b = Number(b);
let result = "";
for(let i = b; i >= a; i -= 2) result += `${i} `;
console.log(result);