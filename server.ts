import { createServer } from "http";
import next from "next";
import { Server } from "socket.io";

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();
const PORT = 3000;

app.prepare().then(() => {
    const http = createServer((req, res) =>
        handle(req, res)
    )
    const io = new Server(http)

    io.on("connection", (socket) => {
        console.log(`User Connected: ${socket.id}`)

        socket.on("chat message", (msg) => {
            io.emit(`chat message ${msg}`)
        })

        socket.on("disconnect", () => {
            console.log(`User disconnected: ${socket.id}`)
        })
    })

    http.listen(PORT, () => {
        console.log(`Chat app running at http://localhost:${PORT}`)
    })
})