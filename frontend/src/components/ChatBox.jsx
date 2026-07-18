import Message from "./Message";

export default function ChatBox({ messages, chatRef }) {
  return (
    <div className="chat-box" ref={chatRef}>
      {messages.map((msg, i) => (
        <Message key={i} role={msg.role} text={msg.text} />
      ))}
    </div>
  );
}