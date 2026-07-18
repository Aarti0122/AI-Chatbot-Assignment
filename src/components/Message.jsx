function Message({ msg }) {
  return (
    <div className={msg.sender === "user" ? "user-msg" : "bot-msg"}>
      {msg.text}
    </div>
  );
}

export default Message;