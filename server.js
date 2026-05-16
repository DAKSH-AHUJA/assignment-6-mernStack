const http = require("http");
const fs = require("fs").promises;
const path = require("path");

const port = 3000;

// Try to read an HTML file and send it to the browser
async function showPage(res, pageName, statusCode) {
  try {
    const fileLocation = path.join(__dirname, "pages", pageName);
    const page = await fs.readFile(fileLocation);
    res.writeHead(statusCode, { "Content-Type": "text/html" });
    res.end(page);
  } catch (err) {
    // If file is missing or can't be read
    res.writeHead(500, { "Content-Type": "text/html" });
    res.end("<h1>Server Error</h1>");
  }
}

// Send the CSS file
async function showCss(res) {
  try {
    const cssLocation = path.join(__dirname, "public", "style.css");
    const cssFile = await fs.readFile(cssLocation);
    res.writeHead(200, { "Content-Type": "text/css" });
    res.end(cssFile);
  } catch (err) {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("CSS file not found");
  }
}

// Create the server
const server = http.createServer(async function (req, res) {
  let myUrl = req.url;

  if (myUrl === "/" || myUrl === "/home") {
    await showPage(res, "home.html", 200);
  } else if (myUrl === "/about") {
    await showPage(res, "about.html", 200);
  } else if (myUrl === "/contact") {
    await showPage(res, "contact.html", 200);
  } else if (myUrl === "/services") {
    await showPage(res, "services.html", 200);
  } else if (myUrl === "/style.css") {
    await showCss(res);
  } else {
    await showPage(res, "404.html", 404);
  }
});

server.listen(port, function () {
  console.log("Server started on port " + port);
});