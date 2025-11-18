const express = require("express");
const app = express();
const PORT = 3000;

// ------------------------
// 1️⃣ Global Middleware using app.use()
// ------------------------
app.use((req, res, next) => {
    console.log("Middleware executed! Time:", new Date().toLocaleTimeString());
    next(); // move to the next middleware/route
});

// ------------------------
// 2️⃣ Built-in middleware to parse JSON
// ------------------------
app.use(express.json());

// ------------------------
// 3️⃣ Create a route
// ------------------------
app.get("/", (req, res) => {
    res.send("Welcome to the Home Page!");
});

// ------------------------
// 4️⃣ Another route
// ------------------------
app.get("/about", (req, res) => {
    res.send("This is About Page!");
});

// ------------------------
// 5️⃣ Start server
// ------------------------
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
