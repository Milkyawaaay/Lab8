const http = require("node:http");
const fs = require("node:fs");
const WebSocket = require("ws");

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });
        res.end(fs.readFileSync("index.html"));
    }
});

const wss = new WebSocket.Server({ server });

wss.on("connection", (socket) => {
    console.log("Клиент подключился");

    socket.on("message", (data) => {
        const message = data.toString();

        console.log("Получено:", message);

        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });
    });

    socket.on("close", () => {
        console.log("Клиент отключился");
    });
});

server.listen(3000, () => {
    console.log("WebSocket сервер запущен: http://localhost:3000");
});