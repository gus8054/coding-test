const fs = require('fs');
const input = fs.readFileSync(0).toString().trim();
let N = Number(input);
const area = N * N;
console.log(area);
if(N < 5) console.log("tiny");