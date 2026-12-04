const fs = require('fs');
const input = fs.readFileSync(0).toString().trim();
let n = Number(input);
let cnt1 = cnt2 = cnt3 = 0;
for(let i = 1; i <= n; i++){
    if(i % 12 === 0) cnt3++;
    else if(i % 3 === 0) cnt2++;
    else if(i % 2 === 0) cnt1++;
}
console.log(cnt1, cnt2, cnt3);