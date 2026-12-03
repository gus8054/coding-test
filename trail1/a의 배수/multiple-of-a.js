const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [n, a] = input;
n = Number(n);
a = Number(a);
let i = 1;
while(i <= n){
    if(i % a === 0) console.log(1);
    else console.log(0);
    i++;
}