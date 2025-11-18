const express = require("express");
const router = express.Router();

// Route 1
router.get("/", (req, res) => {
    res.send("Student Home Page");
});

// Route 2
router.get("/info", (req, res) => {
    res.send("Student Info Page");
});

// Route 3 with parameter
router.get("/details/:id", (req, res) => {
    res.send(`Student Details for ID: ${req.params.id}`);
});

module.exports = router;
