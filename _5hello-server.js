const http = require("http");

// Create a web server
const server = http.createServer((req, res) => {
    // res.writeHead(200, { "Content-Type": "text/plain" });
    // res.end('<h1>Hello</h1>');
    res.end('<h1>Hello from Node.js HTTP server</h1>')
});

// Server listens on port 3000
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000/");
});

