const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [e1,e2] = input;
e1 = Number(e1);
e2 = Number(e2);
if(e1 >= 90){
    if(e2 >= 95) console.log(100000);
    else if(e2 >= 90) console.log(50000);
    else console.log(0);
}
else console.log(0);