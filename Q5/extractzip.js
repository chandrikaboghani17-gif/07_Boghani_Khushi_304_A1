const AdmZip = require("adm-zip");

const zip = new AdmZip("myfolder.zip");

zip.extractAllTo("extracted", true);

console.log("ZIP file extracted successfully!");
console.log("Files extracted to 'extracted' folder.");