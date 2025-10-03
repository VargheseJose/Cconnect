
import React from 'react';
import { Message, Sender } from '../types';
import { BotIcon, UserIcon } from './icons';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.sender === Sender.User;

  const wrapperClasses = `flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`;
  const bubbleClasses = `max-w-xl p-4 rounded-2xl ${
    isUser
      ? 'bg-blue-600 text-white rounded-br-none'
      : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none'
  }`;
  
  const formattedText = message.text.split('\n').map((line, index) => (
    <span key={index}>
      {line}
      <br />
    </span>
  ));

  return (
    <div className={wrapperClasses}>
      {!isUser && <BotIcon />}
      <div className={bubbleClasses}>
        <p className="text-sm whitespace-pre-wrap">{formattedText}</p>
      </div>
      {isUser && <UserIcon />}
    </div>
  );
};

export default MessageBubble;
