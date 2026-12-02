const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b, c] = input;
a = Number(a);
b = Number(b);
c = Number(c);
if(a >= b && a >= c) console.log(a);
else if(b >= a && b >= c) console.log(b);
else console.log(c);