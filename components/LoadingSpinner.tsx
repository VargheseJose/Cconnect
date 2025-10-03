
import React from 'react';
import { BotIcon } from './icons';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex items-start gap-3 justify-start">
        <BotIcon />
        <div className="max-w-md p-4 rounded-2xl rounded-bl-none bg-white dark:bg-gray-700">
            <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-gray-500 animate-pulse [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 rounded-full bg-gray-500 animate-pulse [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 rounded-full bg-gray-500 animate-pulse"></div>
            </div>
        </div>
    </div>
  );
};

export default LoadingSpinner;
