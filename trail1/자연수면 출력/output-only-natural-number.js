const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split(" ");
let [a, b] = input;
a = Number(a);
b = Number(b);

if(a > 0){
    let result = "";
    while(b--) result += a;
    console.log(result);
}else{
    console.log(0);
}