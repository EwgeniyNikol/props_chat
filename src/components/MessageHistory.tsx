import type { FC } from 'react';

interface MessageFrom {
  name: string;
}

export interface Message {
  id: string;
  from: MessageFrom;
  type: 'response' | 'message' | 'typing';
  time: string;
  text?: string;
}

interface MessageHistoryProps {
  list: Message[];
}

const getTypeClass = (type: string): string => {
  switch (type) {
    case 'message':
      return 'message-own';
    case 'response':
      return 'message-response';
    case 'typing':
      return 'message-typing';
    default:
      return '';
  }
};

const MessageHistory: FC<MessageHistoryProps> = ({ list = [] }) => {
  if (list.length === 0) return null;

  return (
    <div className="chat-history">
      {list.map((msg) => (
        <div className={`message-item ${getTypeClass(msg.type)}`} key={msg.id}>
          <div className="message-header">
            <span className="message-author">{msg.from.name}</span>
            <span className="message-time">{msg.time}</span>
          </div>
          {msg.type === 'typing' ? (
            <div className="typing-indicator">
              <span>печатает...</span>
            </div>
          ) : (
            <div className="message-bubble">{msg.text}</div>
          )}
        </div>
      ))}
    </div>
  );
};

export default MessageHistory;