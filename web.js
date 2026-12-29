const http = require('http')
const fs = require('fs')

const server = http.createServer((req,res) => {
    fs.readFile("html/index.html" , 'utf-8', (err,data) => {
        if(err){
            res.writeHead(500 , {"Content-Type" : 'text/plain'})
            res.write("Internal server Error")
            res.end()
        }

        res.writeHead(200 , {"Content-Type" : 'text/html'})
        res.write(data)
        res.end()
    })
})

server.listen(4001)

/*
METHOD                 PURPOSE                                      EXAMPLE

fs.writeFile()         Creates a file or overwrites content         fs.writeFile("a.txt", "Hello", callback)

fs.writeFileSync()     Creates a file or overwrites content         fs.writeFileSync("a.txt", "Hello")

fs.readFile()          Reads a file asynchronously                  fs.readFile("a.txt", "utf8", callback)

fs.readFileSync()      Reads a file synchronously                   fs.readFileSync("a.txt", "utf8")

fs.appendFile()        Adds content without replacing existing      fs.appendFile("a.txt", " World", callback)

fs.appendFileSync()    Adds content without replacing existing      fs.appendFileSync("a.txt", " World")
*/