const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split("\n");
let [l, r] = input;
l = Number(l);
r = Number(r);
let result = 'Low';
if(l >= 1 && r >= 1) result = 'High';
else if(l >= 0.5 && r >= 0.5) result = "Middle";
console.log(result);