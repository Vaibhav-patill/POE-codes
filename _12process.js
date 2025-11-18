// 1. process.pid → current process ID
console.log("1. Process ID:", process.pid);

// 2. process.version → Node.js version
console.log("2. Node Version:", process.version);

// 3. process.platform → OS platform
console.log("3. Platform:", process.platform);

// 4. process.cwd() → current working directory
console.log("4. Current Working Directory:", process.cwd());

// 5. process.memoryUsage() → memory consumption details
console.log("5. Memory Usage:", process.memoryUsage());

// Optional: Exit the process after showing data
// 6. process.exit() (uncomment to use)
process.exit();
