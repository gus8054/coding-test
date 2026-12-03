const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split("\n");
let [_, ...rest] = input;
for(let i = 0; i < rest.length; i++){
    let n = Number(rest[i]);
    if(n % 2 === 1 && n % 3 === 0) console.log(n);
}