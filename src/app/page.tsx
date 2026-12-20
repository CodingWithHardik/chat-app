"use client";
import { SyntheticEvent, useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";

interface ChatMessage {
  id: string;
  message: string;
  user: {
    name: string;
    role: string;
  }
}

function getCookie(key: string): string {
  const match = document.cookie.split("; ").find((row) => row.startsWith(`${key}=`))
  return match ? decodeURIComponent(match.split("=")[1] ?? "") : ""
}

export default function Home() {
  const [user, setUser] = useState<{ name: string; role: string }>({
    name: "",
    role: "",
  });
  const [checked, setChecked] = useState<boolean>(false);
  const [text, setText] = useState<string>("");
  const [message, setMessage] = useState<ChatMessage[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null)
  const socketRef = useRef<Socket | null>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [message])

  useEffect(() => {
    const name = getCookie("name")
    const role = getCookie("role")

    if (!name || !role) {
      window.location.replace("/login")
      return
    }

    setUser({
      name,
      role,
    })
    setChecked(true)
    const socket: Socket = io();
    socketRef.current = socket;

    const onMessage = (msg: ChatMessage) => setMessage((prev) => [...prev, msg]);
    const onHistory = (history: ChatMessage[]) => setMessage(history);
    socket.on("chat_message", onMessage);
    socket.on("chat_history", onHistory)
    return () => {
      socket.off("chat_message", onMessage)
      socket.off("chat_history", onHistory)
      socket.disconnect();
      socketRef.current = null;
    }
  }, [])

  const sendMessage = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    const newText = text.trim()
    const socket = socketRef.current;
    if (!newText || !socket) return;
    socket.emit("chat_message", {
      id: Date.now(),
      message: newText,
      user: user,
    })
    setText("")
  }
  if (!checked) return null;
  return (
    <div className="flex h-screen flex-col">
      <nav>
        <div className="flex bg-gray-950 h-24 w-full justify-center">
          <h1 className="flex text-center items-center font-bold text-4xl">
            CHAT ROOM
          </h1>
        </div>
      </nav>
      <main className="flex-1 overflow-y-auto">
        {
          message.length === 0 && (
            <p className="text-center text-gray-500 text-sm">
              No message yet.
            </p>
          )
        }
        {
          message.map((m) => (
            <div className="flex justify-start" key={m.id}>
              <div className="mx-6 my-2">
                <span className="text-green-400">
                  [{m.user.role}]{m.user.name}
                </span>
                <span className="ml-2">
                  {m.message}
                </span>
              </div>
            </div>
          ))
        }
        <div ref={bottomRef} />
      </main>
      <form className="flex gap-2 bg-gray-900 p-3" onSubmit={sendMessage}>
        <input 
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          placeholder="Type your message..."
          className="flex-1 rounded-full border px-4 py-2 focus:outline-none border-gray-900"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="bg-gray-400 rounded-2xl px-5 py-2 font-semibold text-white hover:bg-gray-200 disabled:opacity-40"
        >Send</button>
      </form>
    </div>
  );
}
