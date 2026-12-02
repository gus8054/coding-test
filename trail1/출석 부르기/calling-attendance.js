const fs = require("fs");
const input = fs.readFileSync(0).toString().trim();
let name = null;
if(input === "1") name = "John";
else if(input === "2") name = "Tom";
else if(input === "3") name = "Paul";
else name = "Vacancy";
console.log(name);