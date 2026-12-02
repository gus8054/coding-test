const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b] = input;
a = Number(a);
b = Number(b);
let result1 = result2 = 0;
if(a < b) result1 = 1;
if(a === b) result2 = 1;

console.log(result1, result2);