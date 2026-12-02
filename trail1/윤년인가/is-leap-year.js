const fs = require("fs");
const input = fs.readFileSync(0).toString().trim();
let Y = Number(input);
if(Y % 4 == 0 && !(Y % 100 === 0 && Y % 400 !== 0)) console.log(true);
else console.log(false);