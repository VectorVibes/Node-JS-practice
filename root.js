
const http = require('http');
const userForm = require('./userForm');
const userDataSubmit = require('./userDataSubmit');

const server = http.createServer((req, res) => {

    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/html" });
        userForm(req, res);
        res.end();

    } else if (req.url === "/submit" && req.method === "POST") {
        res.writeHead(200, { "Content-Type": "text/html" });
        userDataSubmit(req, res);

    } else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Not Found");
    }
});

server.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});
