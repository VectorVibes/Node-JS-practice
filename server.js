const http = require('http')

http.createServer((req, res) => {
    res.write("This is Priya Dubey ")
    res.end("hello") // without thsi line res will not end keep circling 
}).listen(3000);
