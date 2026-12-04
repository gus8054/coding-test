const fs = require('fs');
const input = fs.readFileSync(0).toString().trim().split("\n");
let sumVal = 0;
for(let i = 0; i < input.length; i++){
    const n = Number(input[i]);
    if(n % 2 === 1 && n % 3 === 0) sumVal += n;
}
console.log(sumVal);