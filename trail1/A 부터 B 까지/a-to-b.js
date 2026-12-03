const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b] = input;
a = Number(a);
b = Number(b);
let result = `${a} `;
while(true){
    if(a % 2 == 1) a *= 2;
    else a += 3;
    if(a <= b) result += `${a} `;
    else break;
}
console.log(result);