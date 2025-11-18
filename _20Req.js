const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// 1. req.method → shows HTTP method
app.get("/method", (req, res) => {
    res.send(`Request Method: ${req.method}`);
});

// 2. req.url → shows the requested URL
app.get("/url", (req, res) => {
    res.send(`Requested URL: ${req.url}`);
});

// 3. req.headers → returns request headers
app.get("/headers", (req, res) => {
    res.json({
        message: "Request Headers:",
        headers: req.headers
    });
});

// 4. req.query → read query parameters (?name=Sanika)
app.get("/query", (req, res) => {
    res.json({
        message: "Query Parameters Received:",
        query: req.query
    });
});

// 5. req.params → route parameters (/user/:id)
app.get("/user/:id", (req, res) => {
    res.send(`User ID from req.params: ${req.params.id}`);
});

// Default route
app.get("/", (req, res) => {
    res.send("Test /method, /url, /headers, /query?name=xyz, /user/10");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
