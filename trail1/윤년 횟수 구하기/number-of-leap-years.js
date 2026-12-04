const fs = require("fs");
const input = fs.readFileSync(0).toString().trim();
let n = Number(input);
let cnt = 0;
for(let i = 1; i <= n; i++){
    if(i % 4 === 0 && !(i % 100 === 0 && i % 400 !== 0)) cnt++;
}
console.log(cnt);