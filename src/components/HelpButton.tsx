import React from 'react';

const HelpButton = () => {
  return (
    <div className="fixed bottom-5 right-5 flex items-end gap-3 group">
      <div className="bg-white dark:bg-background-dark/80 backdrop-blur-sm p-3 rounded-lg rounded-br-none shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="text-sm font-bold">Need help? Click me for a hint!</p>
      </div>
      <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white cursor-pointer shadow-lg">
        <span className="material-symbols-outlined !text-6xl">smart_toy</span>
      </div>
    </div>
  );
};

export default HelpButton;
