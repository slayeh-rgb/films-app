const fs = require("fs");
fs.copyFileSync("db.initial.json", "db.json");
console.log("db.json réinitialisé.");
