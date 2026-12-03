const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b] = input;
a = Number(a);
b = Number(b);

let result = "";
let n = parseInt(a/b);
result += String(n) + ".";
let cnt = 20;
let rest = a - (b * n);
while(cnt--){
    rest *= 10;
    let digit = parseInt(rest / b);
    rest -= (digit * b);
    result += String(digit);
}
console.log(result);