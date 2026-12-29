# Node.js Practice

A collection of Node.js learning examples covering core modules, HTTP servers, HTML forms, and database-backed CRUD applications. Most files are small standalone exercises that you can run directly with Node.js.

## Topics and examples

- **Core Node.js modules** — examples using `http`, `fs`, `path`, and operating system and process globals.
- **HTTP servers and responses** — basic servers, JSON responses, request handling, and form submissions.
- **HTML pages** — static pages and a small multi-page site served from the `html/` folder.
- **CRUD applications** — user and employee examples that render EJS templates and connect to MongoDB.
- **Practice data** — sample files in the `files/` and `text/` folders.

## Folder structure

```text
Node_JS/
├── CRUD_NODE/             # MongoDB employee CRUD app and EJS views
├── employee-crud-node/    # Additional employee CRUD practice
├── files/                 # Sample text files used by file-system exercises
├── html/                  # HTML pages and stylesheet for web examples
├── text/                  # Practice text data
├── server.js              # Basic HTTP server (port 3000)
├── simpleAPI.js           # JSON response server (port 3001)
├── web.js                 # Serves an HTML page (port 4001)
└── website.js             # Multi-page HTML site (port 3200)
```

Other root-level `.js` files cover modules, paths, forms, requests, and responses.

## Requirements

- Node.js (LTS recommended)
- npm, for installing dependencies used by the CRUD examples
- MongoDB running locally for the database-backed CRUD examples

The MongoDB examples connect to `mongodb://localhost:27017` and use the `company` database with an `employee` collection.

## Run an example

Open a terminal in the `Node_JS` folder and run a standalone file with Node.js:

```bash
node server.js
```

The server listens on port `3000`. Other examples can be started in the same way:

```bash
node simpleAPI.js
node web.js
node website.js
```

Each server uses its own port. Stop a running server with `Ctrl+C`.

To start the MongoDB employee CRUD example:

```bash
node CRUD_NODE/index.js
```

Make sure MongoDB is running first. The project uses the `mongodb` and `ejs` packages. Install those dependencies from the repository root if they are not already installed:

```bash
npm install
```

## Notes

- Run file and website examples with `Node_JS` as the working directory when they use relative paths such as `html/index.html`.
- CRUD examples are practice projects and may need configuration or code fixes before use in a real application.
- Do not commit database credentials, private data, or local environment files.
