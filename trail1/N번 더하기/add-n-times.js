const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, n] = input;
a = Number(a);
n = Number(n);
for(let i = 0; i < n; i++){
    a += n;
    console.log(a);
}