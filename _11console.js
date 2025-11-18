// 1. console.log() – print normal messages
console.log("1. console.log(): This is a normal log message");

// 2. console.error() – print error messages
console.error("2. console.error(): This is an error message");

// 3. console.warn() – print warning messages
console.warn("3. console.warn(): This is a warning message");

// 4. console.table() – print tabular data
console.table([
    { id: 1, name: "Sanika", branch: "CSE" },
    { id: 2, name: "Riya", branch: "IT" }
]);

// 5. console.time() & console.timeEnd() – measure execution time
console.time("Execution Time");
// for (let i = 0; i < 100000; i++) {} // dummy loop
console.timeEnd("Execution Time");
