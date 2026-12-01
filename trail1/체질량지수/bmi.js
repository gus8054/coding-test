const fs = require('fs');
const input = fs.readFileSync(0).toString().trim().split(" ");
let [h, w] = input;
h = Number(h);
w = Number(w);
function bmi(h, w){
    let result = (10000 * w) / (h*h);
    result = parseInt(result);
    return result;
}
const b = bmi(h, w);
console.log(b);
if(b >= 25) console.log("Obesity");