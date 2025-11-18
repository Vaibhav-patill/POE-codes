const express = require("express");
const app = express();
const PORT = 3000;

// Import router
const studentRouter = require("./routes/student");

// Use router
app.use("/student", studentRouter);

app.get("/", (req, res) => {
    res.send("Welcome to Express Router Demo!");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
