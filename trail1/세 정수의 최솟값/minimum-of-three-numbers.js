const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b, c] = input;
a = Number(a);
b = Number(b);
c = Number(c);

let minVal = a;
if(a <= b && a <= c) minVal = a;
else if(a <= b && a >= c) minVal = c;
else if(a >= b && b <= c) minVal = b;
else if(a >= b && b >= c) minVal = c;
console.log(minVal);