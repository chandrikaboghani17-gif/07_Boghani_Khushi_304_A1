const http = require("http");

const PORT = 3002;

const server = http.createServer(async (req, res) => {

    if (req.url === "/" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("Server is running successfully!");

    } else if (req.url === "/google" && req.method === "GET") {

        try {
            const response = await fetch("https://www.google.com");
            const data = await response.text();

            res.writeHead(200, {
                "Content-Type": "text/html"
            });

            res.end(data);

        } catch (error) {

            res.writeHead(500, {
                "Content-Type": "text/plain"
            });

            res.end("Error fetching Google page: " + error.message);
        }

    } else {

        res.writeHead(404, {
            "Content-Type": "text/plain"
        });

        res.end("404 - Page Not Found");
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});