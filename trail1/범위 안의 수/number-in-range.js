const fs = require("fs");
const input = fs.readFileSync(0).toString().trim();
let a = Number(input);
const result = a >= 10 && a <= 20 ? 'yes' : 'no';
console.log(result);