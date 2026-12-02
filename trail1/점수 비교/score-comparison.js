const fs = require("fs");
const input = fs.readFileSync(0).toString().trim().split("\n");
let [aMath, aEng] = input[0].split(" ");
let [bMath, bEng] = input[1].split(" ");
aMath = Number(aMath);
aEng = Number(aEng);
bMath = Number(bMath);
bEng = Number(bEng);
console.log(+(aMath > bMath && aEng > bEng));