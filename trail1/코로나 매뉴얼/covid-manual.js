const fs = require("fs");
const [a, b, c] = fs.readFileSync(0).toString().trim().split("\n");
let [a_yn, a_tem] = a.split(" ");
let [b_yn, b_tem] = b.split(" ");
let [c_yn, c_tem] = c.split(" ");
a_tem = Number(a_tem);
b_tem = Number(b_tem);
c_tem = Number(c_tem);

const people_yn = [a_yn, b_yn, c_yn];
const people_tem = [a_tem, b_tem, c_tem];

let cnt = 0;
for(let i = 0; i < people_yn.length; i++){
    if(people_yn[i] === "Y" && people_tem[i] >= 37) cnt++;
}
if(cnt >= 2) console.log("E");
else console.log("N");