import React from 'react';

const ToolBar = () => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 mt-4 bg-white dark:bg-background-dark rounded-xl border border-gray-200 dark:border-gray-800">
      <div className="flex gap-2">
        <button className="p-3 rounded-lg text-[#111418] dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800">
          <span className="material-symbols-outlined">play_circle</span>
        </button>
        <button className="p-3 rounded-lg text-[#111418] dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800">
          <span className="material-symbols-outlined">pause_circle</span>
        </button>
        <button className="p-3 rounded-lg text-[#111418] dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800">
          <span className="material-symbols-outlined">restart_alt</span>
        </button>
      </div>
      <div className="flex gap-2">
        <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 bg-accent-yellow text-black gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-4 hover:bg-accent-yellow/90">
          <span className="material-symbols-outlined text-black">draw</span>
          <span className="truncate">Take Notes</span>
        </button>
        <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 bg-primary text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-4 hover:bg-primary/90">
          <span className="material-symbols-outlined">quiz</span>
          <span className="truncate">Help</span>
        </button>
      </div>
    </div>
  );
};

export default ToolBar;
