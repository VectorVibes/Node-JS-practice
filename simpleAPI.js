const http = require('http')

const userData =[
    {
        name:"Priya",
        age:23,
        email:"priya@example.com"
    },
     {
        name:"himu",
        age:23,
        email:"himu@example.com"
    },
     {
        name:"suraj",
        age:26,
        email:"suraj@example.com"
    }
]
const server = http.createServer((req,res) => {
    res.setHeader("Content-Type" , "application/json")
    res.write(JSON.stringify(userData))
    res.end()

})

server.listen(3001);