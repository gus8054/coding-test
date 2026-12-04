const fs = require('fs');
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b] = input;
a = Number(a);
b = Number(b);
let sumVal = 0;
while(a <= b){
    sumVal += a;
    a++;
}
console.log(sumVal);