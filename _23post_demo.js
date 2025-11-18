const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON request body
app.use(express.json());

// Default Home Route
app.get("/", (req, res) => {
    res.send("Welcome! Use POST /student to send student data.");
});

// POST Route
app.post("/student", (req, res) => {
    const student = req.body;  // receive JSON body

    res.status(201).send({
        message: "Student data received successfully!",
        receivedData: student
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
