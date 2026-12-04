const fs = require('fs');
let [a, b] = fs.readFileSync(0).toString().trim().split(" ");
a = Number(a);
b = Number(b);
minVal = Math.min(a, b);
maxVal = Math.max(a, b);
let sumVal = 0;
for(let i = minVal; i <= maxVal; i++){
    if(i % 5 === 0) sumVal += i;
}
console.log(sumVal);