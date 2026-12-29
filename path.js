const path = require('path');
const file = "files/peter.txt";

console.log(path.extname(file));    // .txt
console.log(path.dirname(file));    // text
console.log(path.basename(file));   // peter.txt
console.log(path.resolve("files", "peter.txt")); // Absolute path
console.log(path.isAbsolute(file)); // false

console.log(__dirname); //Gives the absolute path of the directory containing the current JavaScript file.
console.log(__filename);//Gives the absolute path of the current JavaScript file, including its filename.

// The path module is a built-in Node.js module that provides functions for working with file and folder paths.
// 4. Interview questions and answers
// Q1. Is the Path module built into Node.js?

// Yes. It is built in, so you don't need to install it separately.

// Q2. What is the difference between basename() and dirname()?

// basename() returns the final filename, while dirname() returns the directory portion of a path.

// Q3. What is the difference between __dirname and __filename?

// __dirname gives the directory containing the current JavaScript file. __filename gives the complete path to that file.

// Q4. Do we need to import __dirname?

// No. Node.js provides it automatically in CommonJS modules.

// Q5. What is the difference between path.resolve() and path.isAbsolute()?

// path.resolve() creates an absolute path from path segments. path.isAbsolute() checks whether a given path is already absolute.