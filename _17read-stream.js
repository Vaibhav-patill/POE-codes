const fs = require("fs");

// Create a readable stream
const readStream = fs.createReadStream("output.txt", "utf8");

// Event: When data is available
readStream.on("data", (chunk) => {
    console.log("---- New Chunk Received ----");
    console.log(chunk);
});

// Event: When file reading is completed
readStream.on("end", () => {
    console.log("Finished reading file.");
});

// Event: Error handling
readStream.on("error", (err) => {
    console.error("Error reading file:", err);
});
