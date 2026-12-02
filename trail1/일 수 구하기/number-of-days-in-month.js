const fs = require("fs");
const input = fs.readFileSync(0).toString().trim();
// one based index
const mon_days = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

let n = Number(input);
console.log(mon_days[n]);