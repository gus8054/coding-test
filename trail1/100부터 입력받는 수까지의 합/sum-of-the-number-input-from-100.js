const fs = require('fs');
const input = fs.readFileSync(0).toString().trim();
let n = Number(input);
let sumVal = 0;
while(n <= 100){
    sumVal += n;
    n++;
}
console.log(sumVal);