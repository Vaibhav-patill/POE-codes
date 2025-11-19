const net = require("net");

const client = net.createConnection(5000, "127.0.0.1", () => {
    console.log("Connected to server!");
});

client.on("data", (data) => {
    console.log("Server says:", data.toString());
});
