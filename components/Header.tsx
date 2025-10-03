
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex items-center space-x-3 z-10">
      <div className="p-2 bg-blue-600 rounded-md">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
        </svg>
      </div>
      <div>
        <h1 className="text-xl font-bold text-gray-800 dark:text-white">Construction Handbook AI</h1>
        <p className="text-xs text-gray-500 dark:text-gray-400">Your guide to the Site Engineers Handbook</p>
      </div>
    </header>
  );
};

export default Header;
