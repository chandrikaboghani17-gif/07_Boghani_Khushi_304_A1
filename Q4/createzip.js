const fs = require("fs");

async function createZip() {
    const archiverModule = await import("archiver");
    const archiver = archiverModule.default || archiverModule;

    const output = fs.createWriteStream("myfolder.zip");

    const archive = archiver("zip", {
        zlib: { level: 9 }
    });

    output.on("close", () => {
        console.log("ZIP file created successfully!");
        console.log("Total bytes:", archive.pointer());
    });

    archive.on("error", (err) => {
        throw err;
    });

    archive.pipe(output);

    archive.directory("myfolder/", false);

    await archive.finalize();
}

createZip();