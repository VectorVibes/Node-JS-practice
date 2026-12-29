// core module
// os fs http  path event are core module
// third party module express mongo 

const { log } = require('console');
const fs = require('fs');
const os = require('os')


fs.writeFileSync("Dummy.txt" ,"Hello")
console.log(os.platform());
console.log(os.hostname());
console.log(os.cpus());


//Global Object console, process,timer,buffer we dont need to import them we acn cutomise its import instaed of console.log we write log 
console.log(process.pid);
console.log(process.cwd());
console.log(global);
console.log("Node version:", process.version);
console.log("Current file:", __filename);
console.log("Current directory:", __dirname);

setTimeout(() => {
  console.log("Executed after 2 seconds");
}, 2000);

// NOTE
// window is object of browser and global is global object of node js

// Browser JavaScript: window is the global object.
// Node.js: global is the traditional global object.
// Both environments: globalThis refers to the global object.

// console.log(window);
// console.log(globalThis === window); // true

// console.log(global);
// console.log(globalThis === global); // true