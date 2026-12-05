const fs = require('fs');
const input = fs.readFileSync(0).toString().trim();
let n = Number(input);
let sumVal = 0;
for(let i = 1; i*2 <= n; i++){
    if(n % i === 0) sumVal += i;
}
if(sumVal === n) console.log("P");
else console.log("N");