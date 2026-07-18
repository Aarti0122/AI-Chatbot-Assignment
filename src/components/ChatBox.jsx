import { useEffect, useRef } from "react";
import Message from "./Message";

function ChatBox({ messages, typing }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  return (
    <div className="chat-box">
      {messages.map((msg, i) => (
        <Message key={i} msg={msg} />
      ))}

      {typing && <div className="typing">AI is typing...</div>}

      <div ref={bottomRef}></div>
    </div>
  );
}

export default ChatBox;