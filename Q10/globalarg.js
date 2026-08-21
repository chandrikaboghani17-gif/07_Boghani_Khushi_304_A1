//1. Current directory
console.log("Current Directory:", __dirname);

//2. Current file
console.log("Current File:", __filename);

//3. Node version
console.log("Node Version:", process.version);

//4. Operating System
console.log("Operating System:", process.platform);

//5. Command line argument
console.log("\nCommand Line Arguments:");
process.argv.slice(2).forEach((arg, index) => {
    console.log(`Argument ${index + 1}: ${arg}`);
});

setTimeout(() => {
    console.log("\n Program Finished...");
},2000);