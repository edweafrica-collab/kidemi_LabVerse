import React from 'react';

const InstructionsPanel = () => {
  return (
    <div className="bg-white dark:bg-background-dark p-6 rounded-xl border border-gray-200 dark:border-gray-800">
      <h3 className="text-xl font-bold mb-4 text-[#111418] dark:text-white">Instructions</h3>
      <div className="flex items-start gap-4 p-4 rounded-lg bg-primary/10 dark:bg-primary/20 ring-2 ring-primary">
        <div className="flex-shrink-0 size-12 bg-primary text-white rounded-lg flex items-center justify-center">
          <span className="text-2xl font-bold">1</span>
        </div>
        <div className="flex flex-col">
          <p className="font-bold text-[#111418] dark:text-white">Add the seed</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Drag the seed packet from your toolbox and drop it into the pot.</p>
        </div>
      </div>
      <button className="mt-4 w-full flex items-center justify-center gap-2 rounded-xl h-12 px-6 bg-accent-green text-black text-base font-bold hover:bg-accent-green/90">
        <span className="truncate">Next Step</span>
        <span className="material-symbols-outlined text-black">arrow_forward</span>
      </button>
    </div>
  );
};

export default InstructionsPanel;
