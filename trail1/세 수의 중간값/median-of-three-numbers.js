const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b, c] = input;
a = Number(a);
b = Number(b);
c = Number(c);

console.log(+(b > a && b < c));