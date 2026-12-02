const fs = require('fs');
const input = fs.readFileSync(0).toString().trim();
const avg = Number(input);
if(avg >= 1.0) console.log("High");
else if(avg >= 0.5) console.log("Middle");
else console.log("Low");