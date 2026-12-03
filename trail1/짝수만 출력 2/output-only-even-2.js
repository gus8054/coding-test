const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [b, a] = input;
b = Number(b);
a = Number(a);
let result = "";
while(b >= a){
    result += `${b} `;
    b -= 2;
}
console.log(result);