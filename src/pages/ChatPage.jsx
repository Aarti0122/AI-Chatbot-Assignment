import { useContext } from "react";
import { ChatContext } from "../context/ChatContext";

import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";
import InputBox from "../components/InputBox";
import Navbar from "../components/Navbar";

function ChatPage() {
  const { messages, sendMessage, typing } = useContext(ChatContext);

  return (
    <div className="app-layout">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Container */}
      <div className="main-container">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Chat Section */}
        <div className="chat-area">
          <ChatBox messages={messages} typing={typing} />
          <InputBox onSend={sendMessage} />
        </div>
      </div>
    </div>
  );
}

export default ChatPage;