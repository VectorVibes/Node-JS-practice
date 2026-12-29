
const http = require("http");
const { MongoClient, ObjectId } = require("mongodb");
const ejs = require("ejs");
const path = require("path");

const url = "mongodb://localhost:27017";

const userViewPath = path.join(__dirname, "views", "user.ejs");
const addUserViewPath = path.join(__dirname, "views", "addUser.ejs");

async function startServer() {
    const client = new MongoClient(url);

    await client.connect();
    console.log("MongoDB connected successfully");

    const db = client.db("company");
    const collection = db.collection("employee");

    const server = http.createServer(async (req, res) => {

        // 1. GET ALL USERS
        if (req.url === "/users" && req.method === "GET") {
            try {
                const result = await collection.find().toArray();

                const html = await ejs.renderFile(userViewPath, {
                    users: result
                });

                res.writeHead(200, {
                    "Content-Type": "text/html"
                });

                return res.end(html);

            } catch (error) {
                console.error(error);
                res.writeHead(500);
                return res.end("Error fetching users");
            }
        }

        // 2. DISPLAY CREATE USER FORM
        else if (req.url === "/user/create" && req.method === "GET") {
            try {
                const html = await ejs.renderFile(addUserViewPath);

                res.writeHead(200, {
                    "Content-Type": "text/html"
                });

                return res.end(html);

            } catch (error) {
                console.error(error);
                res.writeHead(500);
                return res.end("Error loading form");
            }
        }

        // 3. CREATE USER
        else if (req.url === "/user/create" && req.method === "POST") {

            let body = "";

            req.on("data", (chunk) => {
                body += chunk.toString();
            });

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

                    console.log("Employee added successfully");

                    res.writeHead(303, {
                        Location: "/users"
                    });

                    res.end();

                } catch (error) {
                    console.error(error);

                    res.writeHead(500, {
                        "Content-Type": "text/plain"
                    });

                    res.end("Error saving employee");
                }
            });

            return;

        } else if (req.url.startsWith("/user/delete") && req.method === "GET") {
            const url = new URL(req.url, `http://${req.headers.host}`);
            const id = url.searchParams.get("id");

            await collection.deleteOne({
                _id: new ObjectId(id)
            });
            res.writeHead(303, {
                Location: "/users"
            });
            res.end();
        }
        else if (req.url.startsWith("/user/edit") && req.method === "GET") {

            const url = new URL(req.url, `http://${req.headers.host}`);
            const id = url.searchParams.get("id");

            if (!ObjectId.isValid(id)) {
                res.writeHead(400);
                return res.end("Invalid ID");
            }

            const user = await collection.findOne({
                _id: new ObjectId(id)
            });

            if (!user) {
                res.writeHead(404);
                return res.end("Employee not found");
            }

            const html = await ejs.renderFile(
                path.join(__dirname, "views", "editUser.ejs"),
                { user }
            );

            res.writeHead(200, {
                "Content-Type": "text/html"
            });

            return res.end(html);
        }
        else if (req.url.startsWith("/user/update") && req.method === "POST") {

            const url = new URL(req.url, `http://${req.headers.host}`);
            const id = url.searchParams.get("id");

            let body = "";

            req.on("data", chunk => {
                body += chunk.toString();
            });

            req.on("end", async () => {
                try {
                    const formData = new URLSearchParams(body);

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
                    );

                    res.writeHead(303, {
                        Location: "/users"
                    });

                    res.end();

                } catch (error) {
                    console.error(error);
                    res.writeHead(500);
                    res.end("Error updating employee");
                }
            });

            return;
        }
        // 4. INVALID ROUTE
        else {
            res.writeHead(404, {
                "Content-Type": "text/plain"
            });

            return res.end("Page not found");
        }
    });

    // START SERVER
    server.listen(3000, () => {
        console.log("Server running on port 3000");
    });
}

startServer().catch(console.error);

/*
================ NODE.JS CRUD REVISION ================

1. HTTP SERVER
   - http.createServer() creates HTTP server.
   - req.url identifies the requested route.
   - req.method identifies GET, POST, etc.
   - res.writeHead() sends status and headers.
   - res.end() completes the response.

2. MONGODB CONNECTION
   - MongoClient connects Node.js to MongoDB.
   - client.db() selects database.
   - db.collection() selects collection.

3. FORM DATA HANDLING
   - req.on("data") receives request body chunks.
   - req.on("end") runs after all chunks arrive.
   - chunk.toString() converts Buffer into string.
   - URLSearchParams(body) parses form data.
   - formData.get("name") extracts form values.

4. URL HANDLING
   - new URL(req.url, baseURL) parses URL.
   - url.searchParams.get("id") extracts query parameter.
   - url.pathname accesses URL path.
   - URL query format: /user/delete?id=123
   - Path parameter format: /users/123

5. MONGODB CRUD METHODS
   - insertOne()   : CREATE
   - find()        : READ multiple documents
   - findOne()     : READ one document
   - updateOne()   : UPDATE one document
   - deleteOne()   : DELETE one document
   - $set          : Updates specified fields.
   - ObjectId()    : Converts string ID to MongoDB ObjectId.
   - ObjectId.isValid() : Validates ObjectId format.

6. EJS
   - ejs.renderFile() renders EJS template.
   - <%= %> displays escaped output.
   - <% %> executes JavaScript logic.
   - Pass database data to EJS using renderFile().

7. ASYNC JAVASCRIPT
   - async allows await inside a function.
   - await waits for a Promise to settle.
   - try/catch handles asynchronous errors.

8. HTTP STATUS CODES
   - 200 : Successful request.
   - 201 : Resource created.
   - 303 : Redirect to another URL.
   - 400 : Bad request.
   - 404 : Resource not found.
   - 500 : Internal server error.

9. NODE.JS IMPORTANT MODULES
   - http   : HTTP server.
   - path   : File path handling.
   - mongodb: Database operations.
   - ejs    : Dynamic HTML rendering.
   - Buffer : Binary data handling.

10. INTERVIEW POINTS
    - Pure Node.js does not automatically provide req.body.
    - express.urlencoded() is Express middleware.
    - GET should not modify database records.
    - HTML forms natively support GET and POST.
    - MongoDB automatically generates _id.
    - MongoDB ObjectId and JavaScript string are different types.
    - PRG (Post/Redirect/Get) prevents accidental form resubmission.

=======================================================
*/