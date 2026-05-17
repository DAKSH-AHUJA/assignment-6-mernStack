const http = require("http");
const fs = require("fs").promises;
const path = require("path");

const port = 3000;

async function sendHtml(res, filename, status) {
  try {
    const filePath = path.join(__dirname, "pages", filename);
    const data = await fs.readFile(filePath);
    res.writeHead(status, { "Content-Type": "text/html" });
    res.end(data);
  } catch (err) {
    res.writeHead(500, { "Content-Type": "text/html" });
    res.end("<h1>Server error</h1>");
  }
}

async function sendCss(res) {
  try {
    const cssPath = path.join(__dirname, "public", "style.css");
    const css = await fs.readFile(cssPath);
    res.writeHead(200, { "Content-Type": "text/css" });
    res.end(css);
  } catch (err) {
    res.writeHead(500);
    res.end("CSS missing");
  }
}

const server = http.createServer(async (req, res) => {
  const url = req.url;

  if (url === "/" || url === "/home") {
    await sendHtml(res, "home.html", 200);
  } else if (url === "/about") {
    await sendHtml(res, "about.html", 200);
  } else if (url === "/contact") {
    await sendHtml(res, "contact.html", 200);
  } else if (url === "/services") {
    await sendHtml(res, "services.html", 200);
  } else if (url === "/style.css") {
    await sendCss(res);
  } else {
    await sendHtml(res, "404.html", 404);
  }
});
const port = process.env.PORT || 3000; 
server.listen(port, () => {
  console.log("Server running on port " + port);
});