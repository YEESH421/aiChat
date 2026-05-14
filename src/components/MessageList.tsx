import type { UIMessage } from 'ai';
import MessageBubble from './Message';

interface Props {
  messages: UIMessage[];
  isLoading: boolean;
}

export default function MessageList({ messages, isLoading }: Props) {
  if (messages.length === 0) {
    return (
      <div className="empty-state">
        <p>Send a message to start the conversation.</p>
      </div>
    );
  }

  const lastIsUser = messages[messages.length - 1]?.role === 'user';

  return (
    <div className="message-list">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}
      {isLoading && lastIsUser && (
        <div className="message assistant">
          <div className="bubble thinking">
            <span className="dot" /><span className="dot" /><span className="dot" />
          </div>
        </div>
      )}
    </div>
  );
}
