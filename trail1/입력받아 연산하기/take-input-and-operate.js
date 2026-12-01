const fs = require("fs");
let input = fs.readFileSync(0).toString().trim().split("\n");
let [a, b] = input;
a = Number(a) + 87;
b = Number(b) % 10;
console.log(a);
console.log(b);