import type { UIMessage } from 'ai';
import { isTextUIPart } from 'ai';

interface Props {
  message: UIMessage;
}

export default function MessageBubble({ message }: Props) {
  const isUser = message.role === 'user';
  const text = message.parts.filter(isTextUIPart).map((p) => p.text).join('');

  return (
    <div className={`message ${isUser ? 'user' : 'assistant'}`}>
      <div className="bubble">
        {text || (
          message.role === 'assistant' && (
            <span className="thinking">
              <span className="dot" /><span className="dot" /><span className="dot" />
            </span>
          )
        )}
      </div>
    </div>
  );
}
