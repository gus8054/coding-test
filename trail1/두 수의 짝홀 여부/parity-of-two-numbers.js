const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b] = input;
a = Number(a);
b = Number(b);
if(a % 2 == 0) console.log("even");
else console.log("odd");
if(b % 2 == 0) console.log("even");
else console.log("odd");