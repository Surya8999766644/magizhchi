
let name = "vighnesh";
let phone = "9876543210";

// First 3 letters
let first = name.slice(0, 3);

// Last 2 digits
let last = phone.slice(-2);

// Generate username
let username = (first + last).toLowerCase();

console.log(username);
