const http = require("http");
const PORT = 4000;

const app = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.statusCode = 200;
    res.setHeader("content-type", "text/plain");
    res.end("welocme to express js!");
  } else {
    res.statusCode = 404;
    res.setHeader("content-type", "text/plain");
    //     res.writeHead(404, { "Content-type": "text/plain" });
    res.end("not found!");
  }
});

app.listen(PORT, () => {
  console.log("server is running!");
});
