import { useState, useRef, useEffect } from "react";
import ChatBox from "./ChatBox";
import ChatInput from "./ChatInput";
import "../styles/chat.css";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi 👋 How can I help you?" }
  ]);

  const chatRef = useRef(null);

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    // 1. user message add
    const newMessages = [...messages, { role: "user", text }];
    setMessages(newMessages);

    // 2. backend call
    const res = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });

    const data = await res.json();

    // 3. bot reply add
    setMessages([...newMessages, { role: "bot", text: data.reply }]);
  };

  useEffect(() => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="chat-container">
      <div className="chat-header">AI Chatbot 🤖</div>

      <ChatBox messages={messages} chatRef={chatRef} />

      <ChatInput onSend={sendMessage} />
    </div>
  );
}