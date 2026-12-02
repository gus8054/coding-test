const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b, c] = input;
a = Number(a);
b = Number(b);
c = Number(c);

if((b >= a && a >= c) || (c >= a && a >= b)) console.log(a);
else if((a >= b && b >= c) || (c >= b && b >= a)) console.log(b);
else console.log(c);