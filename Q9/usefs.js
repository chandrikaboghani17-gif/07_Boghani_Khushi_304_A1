const fs = require("fs");

//1. writeFileSync
fs.writeFileSync("text.txt","Hello World.");

//2. readFileSync
console.log(fs.readFileSync("text.txt","utf8"));

//3. appendFileSync
fs.appendFileSync("text.txt","\n Welcome to Node.js");
console.log(fs.readFileSync("text.txT","utf8"));

//4. copyFileSync
fs.copyFileSync("text.txt","copy.txt");
console.log("File copied sucessfully");

//5. existsSync
console.log("Does copy.txt exist?", fs.existsSync("copy.txt"));

//6.readdirSync
console.log("Files in current directory:");
console.log(fs.readdirSync("."));

//7. renameSync
fs.renameSync("copy.txt", "newcopy.txt");
console.log("File renamed successfully");

//8.statSync
console.log("File Information:");
console.log(fs.statSync("text.txt"));

//9.unlinkSync
fs.unlinkSync("newcopy.txt");
console.log("newcopy.txt deleted successfully");