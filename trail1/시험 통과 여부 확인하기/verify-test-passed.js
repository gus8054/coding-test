const fs = require('fs');
const input = fs.readFileSync(0).toString().trim();
const score = Number(input);
if(score >= 80) console.log("pass");
else {
    const rest = 80 - score;;
    console.log(`${rest} more score`);
}