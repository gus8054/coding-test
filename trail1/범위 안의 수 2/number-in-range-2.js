const fs = require('fs');
const input = fs.readFileSync(0).toString().trim().split("\n");
let sumVal = 0;
let cnt = 0;
for(let i = 0; i < input.length; i++){
    const n = Number(input[i]);
    if(n >= 0 && n <= 200){
        sumVal += n;
        cnt++;
    }
}
console.log(sumVal, (sumVal/cnt).toFixed(1));