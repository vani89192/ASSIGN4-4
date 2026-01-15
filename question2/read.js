const fs = require("fs");

function readFileData() {
  return fs.readFileSync("Data.txt", "utf-8");
}

module.exports = readFileData;
