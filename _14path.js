const path = require("path");

// 1. path.basename() – returns file name
console.log("1. basename():", path.basename("/home/user/docs/file.txt"));

// 2. path.dirname() – returns directory name
console.log("2. dirname():", path.dirname("/home/user/docs/file.txt"));

// 3. path.extname() – returns file extension
console.log("3. extname():", path.extname("index.html"));

// 4. path.join() – joins paths
console.log("4. join():", path.join("folder", "subfolder", "file.txt"));

// 5. path.resolve() – returns absolute path
console.log("5. resolve():", path.resolve("folder", "file.txt"));
