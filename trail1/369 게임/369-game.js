const fs = require("fs");
const input = fs.readFileSync(0).toString().trim();
let n = Number(input);
let result = "";
for(let i = 1; i <= n; i++){
    if(i % 3 === 0){
        result += "0 ";
        continue;
    }
    let target = i;
    while(target){
        const digit = target % 10;
        if(digit === 3 || digit === 6 || digit === 9) break;
        target = parseInt(target / 10);
    }
    if(target === 0) result += `${i} `;
    else result += "0 ";
}
console.log(result);