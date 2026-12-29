const http = require('http')

const server = http.createServer((req, res) => {
    console.log(req.url); // output / if /test then /test cause root domain dont show after that thing shown
    console.log(req.headers.host);
    console.log(req.headers);
    console.log(req.method);

    if (req.url == "/") {
        res.write("<h1>hello</h1>")

    } else if (req.url == "/home") {
        res.write("<h1>hello Home</h1>")

    } else {
        res.write("<h1> 404 Not Found </h1>")

    }


    res.end()
})

server.listen(3002)