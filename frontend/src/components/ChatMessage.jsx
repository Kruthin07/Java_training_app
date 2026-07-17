function ChatMessage({ type, message }) {
  const isUser = type === "user";

  return (
    <div className={`message-row ${isUser ? "user-row" : "ai-row"}`}>
      <div className={`avatar ${isUser ? "user-avatar" : "ai-avatar"}`}>
        {isUser ? "U" : "AI"}
      </div>

      <div className={`message-bubble ${isUser ? "user-message" : "ai-message"}`}>
        <span className="message-label">
          {isUser ? "You" : "Spring AI"}
        </span>

        <p>{message}</p>
      </div>
    </div>
  );
}

export default ChatMessage;