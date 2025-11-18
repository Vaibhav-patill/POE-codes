// A simple function that accepts a callback
function addNumbers(a, b, callback) {
    console.log("Adding numbers...");

    let result = a + b;

    // Calling the callback function
    callback(result);
}

// Callback function: receives result
function displayResult(sum) {
    console.log("Result is:", sum);
}

// Call the main function with callback
addNumbers(10, 20, displayResult);
