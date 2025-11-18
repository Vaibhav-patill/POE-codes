const fs = require("fs");

// Content to write
const data = "Hello! This text is written using fs.writeFile in Node.js.";

// Write to file
fs.writeFile("output.txt", data, (err) => {
    if (err) {
        console.error("Error writing to file:", err);
        return;
    }

    console.log("Data successfully written to output.txt");
});
