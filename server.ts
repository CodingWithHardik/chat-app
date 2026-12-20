import { createServer } from "http";
import next from "next";
import { Server } from "socket.io";


interface ChatMessage {
  id: string;
  message: string;
  user: {
    name: string;
    role: string;
  }
}
const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();
const PORT = 3000;
const messages: ChatMessage[] = [];

app.prepare().then(() => {
    const http = createServer((req, res) =>
        handle(req, res)
    )
    const io = new Server(http)

    io.on("connection", (socket) => {
        console.log(`User Connected: ${socket.id}`)

        socket.emit("chat_history", messages)

        socket.on("chat_message", (msg) => {
            messages.push(msg)
            io.emit(`chat_message`, msg)
        })

        socket.on("disconnect", () => {
            console.log(`User disconnected: ${socket.id}`)
        })
    })

    http.listen(PORT, () => {
        console.log(`Chat app running at http://localhost:${PORT}`)
    })
})