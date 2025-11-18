const fs = require("fs");

// Directory to read (current directory)
const folderPath = ".";

// Read directory contents
fs.readdir(folderPath, (err, files) => {
    if (err) {
        console.error("Error reading directory:", err);
        return;
    }

    console.log("Files and Folders inside the directory:");
    files.forEach((file) => {
        console.log(file);
    });
});
