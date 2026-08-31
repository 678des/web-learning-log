const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    const html = fs.readFileSync("index.html");

    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
    });

    res.end(html);
    return;
  }

  if (req.method === "GET" && req.url === "/post-request.js") {
    const js = fs.readFileSync("post-request.js");

    res.writeHead(200, {
      "Content-Type": "application/javascript",
    });

    res.end(js);
    return;
  }

  if (req.method === "POST" && req.url === "/api/decisions") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      console.log("サーバーが受け取ったJSON:", body);

      const data = JSON.parse(body);

      console.log("JSONをJavaScriptとして読むと:", data);

      res.writeHead(201, {
        "Content-Type": "application/json",
      });

      res.end(
        JSON.stringify({
          id: 123,
          message: "受け取りました",
          goal: data.goal,
          worry: data.worry,
        }),
      );
    });

    return;
  }

  res.writeHead(404);
  res.end("Not Found");
});

server.listen(3000, () => {
  console.log("http://localhost:3000 で起動しました");
});
