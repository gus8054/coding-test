const fs = require('fs');
const input = fs.readFileSync(0).toString().trim();
const money = Number(input);
let product = "no";
if(money >= 3000) product = "book";
else if(money >= 1000) product = "mask";
else if(money >= 500) product = "pen";
console.log(product);