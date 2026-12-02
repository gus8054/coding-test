const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b, c] = input;
a = Number(a);
b = Number(b);
c = Number(c);
const result1 = +(a === Math.min(a, b, c));
const result2 = +(a === b && b === c);
console.log(result1, result2);