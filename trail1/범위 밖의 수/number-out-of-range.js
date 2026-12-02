const fs = require("fs");
const input = fs.readFileSync(0).toString().trim();
let a = Number(input);
console.log((a < 10 || a > 20) === true ? "yes" : "no");