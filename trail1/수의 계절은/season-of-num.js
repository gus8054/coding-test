const fs = require("fs");
const input = fs.readFileSync(0).toString().trim();
let mon = Number(input);
let season = 'Winter';
if(mon >= 3 && mon <= 5) season = "Spring";
else if(mon >= 6 && mon <= 8) season = "Summer";
else if(mon >= 9 && mon <= 11) season = "Fall";
console.log(season);