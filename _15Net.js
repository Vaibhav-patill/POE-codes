const net = require("net");

// 1. Create a TCP server
const server = net.createServer((socket) => {
    
    console.log("Client connected!");

    // 2. socket.write() – Send data to client
    socket.write("Hello from TCP Server!\n");

    // 3. socket.end() – Close connection
    socket.end("Goodbye from server!\n");

    socket.on("error", (err) => {});
});

// 4. server.listen() – Start server
server.listen(5000, () => {
    console.log("Server running on port 5000");

    // 5. server.getConnections() – Get active client connections
    server.getConnections((err, count) => {
        if (err) throw err;
        console.log("Active Connections:", count);
    });
});
