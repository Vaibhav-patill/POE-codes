const fs = require("fs");

// 1. fs.writeFile() – write data to a file
fs.writeFile("sample.txt", "Hello, this is writeFile example!", (err) => {
  if (err) throw err;
  console.log("1. writeFile(): Data written to sample.txt");

  // 2. fs.readFile() – read data from a file
  fs.readFile("sample.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log("2. readFile(): File content ->", data);

    // 3. fs.appendFile() – append data to file
    fs.appendFile(
      "sample.txt",
      "\nAppending new line using appendFile.",
      (err) => {
        if (err) throw err;
        console.log("3. appendFile(): Data appended");

        // 4. fs.rename() – rename a file
        fs.rename("sample.txt", "renamed.txt", (err) => {
          if (err) throw err;
          console.log("4. rename(): File renamed to renamed.txt");

          // 5. fs.unlink() – delete a file
          fs.unlink("renamed.txt", (err) => {
            if (err) throw err;
            console.log("5. unlink(): File deleted");
          });
        });
      }
    );
  });
});
