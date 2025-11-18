const fs = require("fs");

// Read file contents (input.txt must exist in same folder)
fs.readFile("output.txt", "utf8", (err, data) => {
    if (err) {
        console.error("Error reading file:", err);
        return;
    }

    console.log("File Contents:");
    console.log(data);
});
