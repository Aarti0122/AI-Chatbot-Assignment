import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatBox from "./components/ChatBox";
import InputBox from "./components/InputBox";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    const userMsg = { text, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);

    setTyping(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();

      setTyping(false);

      setMessages((prev) => [
        ...prev,
        { text: data.reply, sender: "bot" },
      ]);
    } catch (err) {
      setTyping(false);

      setMessages((prev) => [
        ...prev,
        { text: "Server error ❌", sender: "bot" },
      ]);
    }
  };

  return (
    <div className="container">
      <Sidebar />

      <div className="chat-area">
        <ChatBox messages={messages} typing={typing} />
        <InputBox onSend={sendMessage} />
      </div>
    </div>
  );
}

export default App;