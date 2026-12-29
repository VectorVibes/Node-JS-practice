const http = require('http')

const age = 23
const server = http.createServer((req,res) => {
    res.setHeader("content-type" , "text/html") // to understand browser that thsi content html to get html tags 
    res.write(
        `
        <html>
        <header>test </header?
        <title> test app </title?
        <body>
        <h1> Hello Priya Dubey ,Nice to meet you</h1>
        <h3> ${age}</h3>
        </body>
        </html>
        
        `
    )
    res.end() // end the response
    // process.exit()
     // end the process last request need to restart
    
})

server.listen(3000)