const fs = require("fs");
const [a, b] = fs.readFileSync(0).toString().trim().split("\n");
let [a_age, a_sex] = a.split(" ");
let [b_age, b_sex] = b.split(" ");
if(a_age >= 19 && a_sex === 'M' || b_age >= 19 && b_sex === 'M') console.log(1);
else console.log(0);