//https://www.codetree.ai/ko/trails/complete/curated-cards/challenge-minimum-of-three-numbers/description
const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b, c] = input;
a = Number(a);
b = Number(b);
c = Number(c);

let minVal = a;
if(a <= b && a <= c) minVal = a;
else if(b <= a && b <= c) minVal = b;
else minVal = c;
console.log(minVal);