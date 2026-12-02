const fs = require("fs");
const input = fs.readFileSync(0).toString().trim();
let a = Number(input);
console.log((a % 13 === 0 || a % 19 === 0) ? "True" : "False");