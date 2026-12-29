const http = require('http');
const fs = require('fs');
const queryString = require('querystring')
const server = http.createServer((req, res) => {

    if (req.url === "/") {

        fs.readFile("html/form.html", "utf-8", (error, data) => {

            if (error) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("Internal Server Error");
                return;
            }

            res.writeHead(200, { "Content-Type": "text/html" });
            res.write(data);
            res.end();
        });

} else if (req.url === "/submit" && req.method === "POST") {

    let dataBody = [];

    req.on("data", (chunks) => {
        dataBody.push(chunks);
    });

    req.on("end", () => {
        let rawData = Buffer.concat(dataBody).toString();
        let readableData = queryString.parse(rawData);
        let dataString = `My name is ${readableData.name} and my email is ${readableData.email}`
        console.log(readableData);
        console.log(dataString);
        fs.writeFileSync("text/" +readableData.name+".txt",dataString) // this is sync work rather then readfile is async not wait
        

        res.writeHead(200, { "Content-Type": "text/html" });
        res.write(`<h1>Form submitted successfully</h1>`);
        res.write(`<p>Name: ${readableData.name || ""}</p>`);
        res.write(`<p>Email: ${readableData.email || ""}</p>`);
        
        res.end();
    });

    } else {

        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Not Found");
    }
});

server.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});