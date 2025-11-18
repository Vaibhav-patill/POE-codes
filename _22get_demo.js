const express = require("express");
const app = express();
const PORT = 3000;

// Default route for '/'
app.get("/", (req, res) => {
    res.send("Welcome to GET Method Demonstration!");
});

// GET route to return student details
app.get("/student", (req, res) => {
    const student = {
        id: 1,
        name: "Sanika",
        branch: "CSE",
        cgpa: 8.23
    };

    res.send(student);
});

// GET route with URL parameter
app.get("/student/:id", (req, res) => {
    res.send(`Requested Student ID: ${req.params.id}`);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
