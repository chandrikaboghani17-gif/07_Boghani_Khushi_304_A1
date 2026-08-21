const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    res.end("Hello from Q8 NodeJS Server!");
});

server.listen(3003, () => {
    console.log("Server running at http://localhost:3003");
});