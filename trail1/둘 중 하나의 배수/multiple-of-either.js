const fs = require("fs");
const input = fs.readFileSync(0).toString().trim();
let a = Number(input);
console.log(+(a % 3 === 0 || a % 5 === 0));