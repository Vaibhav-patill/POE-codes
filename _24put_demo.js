const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Default GET route (fix for Cannot GET /)
app.get("/", (req, res) => {
    res.send("Welcome! Use PUT /student/update/:id to update student details.");
});

// Sample data
let student = {
    id: 1,
    name: "Sanika",
    branch: "CSE"
};

// PUT route
app.put("/student/update/:id", (req, res) => {
    const id = parseInt(req.params.id);

    if (id !== student.id) {
        return res.status(404).send("Student not found");
    }

    student.name = req.body.name;
    student.branch = req.body.branch;

    res.send({
        message: "Student data updated successfully",
        updatedStudent: student
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
