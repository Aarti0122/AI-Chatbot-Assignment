import { useState } from "react";

function InputBox({ onSend }) {
  const [text, setText] = useState("");

  const handleSend = () => {
    onSend(text);
    setText("");
  };

  return (
    <div className="input-box">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type message..."
        onKeyDown={(e) => {
          if (e.key === "Enter" && text.trim() !== "") {
            handleSend();
          }
        }}
      />

      <button onClick={handleSend}>Send</button>
    </div>
  );
}

export default InputBox;