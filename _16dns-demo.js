const dns = require("dns");

// 1. dns.lookup() → Get IP address of a domain
dns.lookup("www.google.com", (err, address, family) => {
    if (err) throw err;
    console.log("1. dns.lookup()");
    console.log(`Address: ${address}, Family: IPv${family}\n`);
});

// 2. dns.resolve4() → Resolve only IPv4 addresses
dns.resolve4("www.google.com", (err, addresses) => {
    if (err) throw err;
    console.log("2. dns.resolve4()");
    console.log("IPv4 Addresses:", addresses, "\n");
});

// 3. dns.reverse() → Reverse lookup (IP → domain)
dns.reverse("8.8.8.8", (err, hostnames) => {
    if (err) throw err;
    console.log("3. dns.reverse()");
    console.log("Hostnames for 8.8.8.8:", hostnames);
});
