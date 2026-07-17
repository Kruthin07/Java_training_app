import ChatMessage from "./ChatMessage";

function ChatWindow({ messages, loading }) {
  return (
    <div className="chat-window">
      {messages.length === 0 ? (
        <div className="welcome-message">
          <div className="welcome-icon">✨</div>

          <h2>Welcome to Spring AI Assistant</h2>

          <p>
            Ask questions and receive answers from the locally running Ollama
            model.
          </p>

          <div className="sample-questions">
            <span>Try asking:</span>

            <button>What is Spring AI?</button>
            <button>Explain dependency injection</button>
            <button>What is a REST API?</button>
          </div>
        </div>
      ) : (
        messages.map((chat, index) => (
          <ChatMessage
            key={`${chat.type}-${index}`}
            type={chat.type}
            message={chat.message}
          />
        ))
      )}

      {loading && (
        <div className="message-row ai-row">
          <div className="avatar ai-avatar">AI</div>

          <div className="message-bubble ai-message loading-message">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatWindow;