const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b] = input;
a = Number(a);
b = Number(b);
console.log(+(a >= b));
console.log(+(a > b));
console.log(+(a <= b));
console.log(+(a < b));