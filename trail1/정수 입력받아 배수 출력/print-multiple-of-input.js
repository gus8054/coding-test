const fs = require('fs');
const input = fs.readFileSync(0).toString().trim();
let N = Number(input);
let result = "";
for(let i = N; i <= 5 * N; i += N) result += `${i} `;
console.log(result);