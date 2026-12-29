
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {

    // Read the shared header synchronously
    const headerData = fs.readFileSync('html/header.html', 'utf8');

    // Handle CSS separately
    if (req.url === '/style.css') {
        fs.readFile('html/style.css', 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                return res.end('CSS file error');
            }

            res.writeHead(200, { 'Content-Type': 'text/css' });
            res.end(data);
        });

        return;
    }

    // Default homepage filename
    let file = '/home';

    // For any other page, use its URL as the filename
    if (req.url !== '/') {
        file = req.url;
    }

    // Build the HTML filename dynamically
    const fullName = 'html' + file + '.html';

    fs.readFile(fullName, 'utf8', (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            return res.end('404 Page Not Found');
        }

        // Insert shared header after the opening body tag
        // It will serach body then it will combine body with header
        // It keeps the original <body> tag and inserts the header immediately after it. 
        // The original page content stays unchanged.
        // string.replace(searchValue, newValue);
        const finalHTML = data.replace('<body>', '<body>' + headerData);

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(finalHTML);
    });
});

server.listen(3200, () => {
    console.log('Server running at http://localhost:3200');
});


/*
What I learned from this code:

1. http.createServer() creates an HTTP server that handles browser requests.

2. req.url tells us which page or resource the browser is requesting.
   Examples: "/", "/about", "/contact", "/style.css".

3. Dynamic file path:
   - If req.url is "/", we set file = "/home".
   - Otherwise, file = req.url.
   - 'html' + file + '.html' creates the file path.
   Examples:
     "/"       -> html/home.html
     "/about"  -> html/about.html
     "/contact" -> html/contact.html

4. fs.readFile() reads the requested HTML file asynchronously.
   The callback handles the file data after reading finishes.

5. Shared header:
   We read the common header from header.html.
   This allows us to reuse the same header on different pages.

6. data.replace('<body>', '<body>' + headerData):
   - Searches for the opening <body> tag in the page HTML.
   - Replaces it with the opening <body> tag plus the header HTML.
   - This inserts the shared header immediately after <body>.
   - replace() returns a new string; it does not change the original data.

7. res.writeHead() sends the HTTP status code and response headers.

8. res.end() sends the final HTML to the browser and ends the response.

9. CSS request:
   The browser requests /style.css separately.
   The server reads the CSS file and responds with Content-Type: text/css.

10. Error handling:
    If the requested HTML file cannot be read, we can return a 404
    response instead of leaving the request unfinished.

Main concept:
One server can serve multiple HTML pages using dynamic file paths
and insert a reusable header into each page.
*/