const http = require("http")
const { MongoClient, ObjectId } = require("mongodb")
const ejs = require("ejs")
const path = require("path")
const { URLSearchParams } = require("url")

const url = "mongodb://localhost:27017"

async function startServer() {

    const client = new MongoClient(url)

    await client.connect()
    const db = client.db("company")
    const collection = db.collection("employee")

    const server = http.createServer(async (req, res) => {

        // GET ALL USERS 
        if (req.url === "/users" && req.method === "GET") {

            try {
                const result = await collection.find().toArray()

                const html = await ejs.renderFile(path.join(__dirname, "views", "users.ejs"), {
                    users: result
                });

                res.writeHead(200, {
                    " Content-Type": "text/html"
                })
                return res.end(html)
            } catch (err) {
                res.writeHead(500)
                res.end("error fetching users")
            }
        } else if (req.url === "/user/create" && req.method === "GET") {
            try {
                const html = await ejs.renderFile(path.join(__dirname, "views", "addUsers.ejs"))

                res.writeHead(200, {
                    "Content-Type": "text/html"
                })

                return res.end(html)

            } catch (error) {
                res.writeHead(500)
                res.end("failed to load form try after some time")

            }
        } else if (req.url === "/user/create" && req.method === "POST") {
            let body = ""

            req.on("data", (chunks) => {
                body += chunks.toString()
            })

            req.on("end", async () => {
                try {
                    const formData = new URLSearchParams(body);

                    const name = formData.get("name");
                    const email = formData.get("email");
                    const age = Number(formData.get("age"));
                    const city = formData.get("city");

                    await collection.insertOne({
                        name,
                        email,
                        age,
                        city
                    });

                    res.writeHead(303, {
                        location: "/users"
                    })

                    res.end()
                } catch (error) {
                    console.error(error);

                    res.writeHead(500, {
                        "Content-Type": "text/plain"
                    });

                    res.end("Error saving employee");
                }
            })

        } else if (req.url.startsWith("/user/delete") && req.method === "GET") {
            const url = new URL(req.url, `http://${req.headers.host}`)

            const id = url.searchParams.get("id")

            await collection.deleteOne({
                _id: new ObjectId(id)
            })

            res.writeHead(303, {
                Location: "/users"
            });
            res.end();
        } else if (req.url.startsWith("/user/edit") && req.method === "GET") {
            const url = new URL(req.url, `http://${req.headers.host}`)
            const id = url.searchParams.get("id")

            if (!ObjectId.isValid(id)) {
                res.writeHead(400);
                return res.end("Invalid Id")

            }



            const user = await collection.findOne({
                _id: new ObjectId(id)
            })

            const html = await ejs.renderFile(path.join(__dirname, "views", "editUsers.ejs"), {
                user
            })

            res.writeHead(200, {
                "Content-Type": "text/html"
            });

            return res.end(html);
        } else if (req.url.startsWith("/user/edit") && req.method === "GET") {
            const url = new URL(req.url, `http://${req.headers.host}`)
            const id = url.searchParams.get("id")

            let body = ""

            req.on("data", (chunk) => {
                body = + chunk.toString()
            })

            req.on("end", async () => {
                try {
                    const formData = new URLSearchParams(body)

                    await collection.updateOne(
                        { _id: new ObjectId(id) },
                        {
                            $set: {
                                name: formData.get("name"),
                                email: formData.get("email"),
                                age: Number(formData.get("age")),
                                city: formData.get("city")
                            }
                        }
                    )

                    res.writeHead(303, {
                        Location: "/user"
                    })

                    res.end()

                } catch (error) {
                    console.error(error);
                    res.writeHead(500);
                    res.end("Error updating employee");

                }
            });

            return
        } else {
            res.writeHead(404, {
                "Content-Type": "plain/text"
            })
            return res.end("Page not found");

        }




    })

    server.listen(3000, () => {
        console.log("running on port 3000");

    })
}
