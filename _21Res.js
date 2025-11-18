const express = require("express");
const app = express();
const PORT = 3000;

// 1. res.send()
app.get("/send", (req, res) => {
    res.send("This is res.send(): Sending a simple response!");
});

// 2. res.json()
app.get("/json", (req, res) => {
    res.json({
        message: "This is res.json()",
        status: "Success",
        data: { name: "Sanika", age: 21 }
    });
});

// 3. res.status()
app.get("/status", (req, res) => {
    res.status(201).send("Status code 201: Resource created!");
});

// 4. res.sendFile()
app.get("/file", (req, res) => {
    res.sendFile("./" + "/sample.txt");  // create sample.txt in same folder
});

// 5. res.redirect()
app.get("/redirect", (req, res) => {
    res.redirect("/send");
});

// Default route
app.get("/", (req, res) => {
    res.send("Welcome! Test /send, /json, /status, /file, /redirect");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
