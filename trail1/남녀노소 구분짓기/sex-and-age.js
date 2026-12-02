const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split("\n");
let [sex, age] = input;
sex = Number(sex);
age = Number(age);

let result = null;
if(sex === 0){
    if(age >= 19) result = "MAN";
    else result = "BOY";
}else{
    if(age >= 19) result = 'WOMAN';
    else result = "GIRL";
}
console.log(result);