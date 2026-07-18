import { createContext, useState } from "react";

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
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

      const botMsg = { text: data.reply, sender: "bot" };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setTyping(false);

      setMessages((prev) => [
        ...prev,
        { text: "Server error ❌", sender: "bot" },
      ]);
    }
  };

  return (
    <ChatContext.Provider
      value={{ messages, sendMessage, typing }}
    >
      {children}
    </ChatContext.Provider>
  );
};