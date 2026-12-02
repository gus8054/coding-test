const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split("\n");
let [a, b] = input;
let [a_math, a_eng] = a.split(" ");
let [b_math, b_eng] = b.split(" ");
a_math = Number(a_math);
a_eng = Number(a_eng);
b_math = Number(b_math);
b_eng = Number(b_eng);

if(a_math > b_math) console.log("A");
else if(a_math === b_math && a_eng > b_eng) console.log("A");
else console.log("B");
