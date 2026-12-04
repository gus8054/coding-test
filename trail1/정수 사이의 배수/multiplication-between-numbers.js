const fs = require('fs');
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b] = input;
let sumVal = cnt = 0;
a = Number(a);
b = Number(b);
while(a <= b){
    if(a % 5 === 0 || a % 7 === 0){
        sumVal += a;
        cnt++;
    } 
    a++;
}
console.log(sumVal, (sumVal/cnt).toFixed(1));