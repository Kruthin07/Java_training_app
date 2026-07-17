import { useState } from "react";

function ChatForm({ onSendMessage, loading }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || loading) {
      return;
    }

    onSendMessage(trimmedMessage);
    setMessage("");
  };

  return (
    <form className="chat-form" onSubmit={handleSubmit}>
      <textarea
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Ask anything about Java, Spring Boot, Spring AI..."
        rows="3"
        disabled={loading}
      />

      <div className="chat-form-footer">
        <span>{message.length}/500</span>

        <button type="submit" disabled={loading || !message.trim()}>
          {loading ? "Thinking..." : "Send Message"}
        </button>
      </div>
    </form>
  );
}

export default ChatForm;