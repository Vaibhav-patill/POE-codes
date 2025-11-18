const fs = require("fs");

// Create a writable stream
const writeStream = fs.createWriteStream("output.txt");

// Write data to the stream
writeStream.write("Hello, this is the first line.\n");
writeStream.write("This is the second line.\n");
writeStream.write("Writing data using writable streams in Node.js.\n");

// End the stream
writeStream.end("Stream ended successfully.\n");

// Event listener when writing is finished
writeStream.on("finish", () => {
    console.log("Data written successfully to output.txt");
});

// Event listener for error
writeStream.on("error", (err) => {
    console.error("Error writing to stream:", err);
});
