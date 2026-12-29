const http = require('http')

const port = Number(process.argv[2]) || 3000;
console.log("-------------------" ,process.argv);

const server = http.createServer((req,res) => {
    res.write("Hello this is for command line input testing port by dynamic port")
    res.end()
})


server.listen(port)

