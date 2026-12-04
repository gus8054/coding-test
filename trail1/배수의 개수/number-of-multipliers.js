const fs = require('fs');
const input = fs.readFileSync(0).toString().trim().split("\n");
let cnt3 = cnt5 = 0;
for(let i = 0; i < input.length; i++){
    const n = Number(input[i]);
    if(n % 3 === 0) cnt3++;
    if(n % 5 === 0) cnt5++;
}
console.log(cnt3, cnt5);