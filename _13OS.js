const os = require("os");

// 1. os.platform() – returns OS platform
console.log("1. Platform:", os.platform());

// 2. os.arch() – returns CPU architecture
console.log("2. Architecture:", os.arch());

// 3. os.cpus() – returns CPU core details
console.log("3. CPU Cores:", os.cpus().length);

// 4. os.freemem() – returns free system memory
console.log("4. Free Memory:", os.freemem(), "bytes");

// 5. os.homedir() – returns current user's home directory
console.log("5. Home Directory:", os.homedir());
