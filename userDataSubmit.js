const queryString = require('querystring')

function userDataSubmit(req, res) {
    res.write(`
         <h1> You see data in userForm here </h1>
    `)
    let DataForm = []
    req.on("data", (chunks) => {
        DataForm.push(chunks)
    })
    req.on("end", () => {
        const rawData = Buffer.concat(DataForm).toString()
        const readableData = queryString.parse(rawData);
        res.write(`Username: ${readableData.userName}
           User Email: ${readableData.userEmail}`)
            res.end()
    })
    
}
module.exports = userDataSubmit