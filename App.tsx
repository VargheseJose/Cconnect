
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Message, Sender } from './types';
import { getChatResponse } from './services/geminiService';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import MessageInput from './components/MessageInput';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial-bot-message',
      text: "Hello! I am the Construction Handbook AI assistant. Ask me anything about the 'Construction Hand Book for Site Engineers'.",
      sender: Sender.Bot,
    },
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const isApiKeyMissing = !process.env.API_KEY;

  const handleSendMessage = useCallback(async (inputText: string) => {
    if (!inputText.trim() || isLoading || isApiKeyMissing) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text: inputText,
      sender: Sender.User,
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const botResponseText = await getChatResponse(inputText);
      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        text: botResponseText,
        sender: Sender.Bot,
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      const errorMessageObj: Message = {
        id: `error-${Date.now()}`,
        text: `Sorry, I encountered an error: ${errorMessage}`,
        sender: Sender.Bot,
      };
       setMessages(prev => [...prev, errorMessageObj]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, isApiKeyMissing]);

  return (
    <div className="bg-gray-100 dark:bg-gray-900 h-screen flex flex-col font-sans">
      <Header />
       {isApiKeyMissing && (
        <div className="bg-red-500 text-white text-center p-2">
          <strong>Error:</strong> API_KEY is not configured. Please set the API_KEY environment variable. The chatbot is disabled.
        </div>
      )}
      <ChatWindow messages={messages} isLoading={isLoading} />
      <MessageInput onSendMessage={handleSendMessage} disabled={isLoading || isApiKeyMissing} />
    </div>
  );
};

export default App;