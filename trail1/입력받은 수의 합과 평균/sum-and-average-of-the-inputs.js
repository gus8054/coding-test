const fs = require('fs');
let [len, ...input] = fs.readFileSync(0).toString().trim().split("\n");
len = Number(len);
let sumVal = 0;
for(let i = 0; i < len; i++){
    sumVal += Number(input[i]);
}
console.log(sumVal, (sumVal / len).toFixed(1));
