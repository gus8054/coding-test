const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b] = input;
a = Number(a);
b = Number(b);
let result = "";
for(let i = a; i <= b; i += 2) result += `${i} `;
console.log(result);
