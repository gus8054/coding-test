const fs = require("fs");
const input = fs.readFileSync(0).toString().trim();
let n = Number(input);
let result = "";
while(n--)  result += `${n+1} `;
console.log(result);