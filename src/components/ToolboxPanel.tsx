import React from 'react';

const ToolboxPanel = () => {
  return (
    <div className="bg-white dark:bg-background-dark p-6 rounded-xl border border-gray-200 dark:border-gray-800">
      <h3 className="text-xl font-bold mb-4 text-[#111418] dark:text-white">Toolbox</h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-4">
        <div className="flex flex-col items-center justify-center gap-2 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors group">
          <span className="material-symbols-outlined text-4xl text-yellow-500">eco</span>
          <p className="text-xs font-medium text-center text-gray-700 dark:text-gray-300 group-hover:text-primary dark:group-hover:text-white">Seed</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors group">
          <span className="material-symbols-outlined text-4xl text-blue-400">water_drop</span>
          <p className="text-xs font-medium text-center text-gray-700 dark:text-gray-300 group-hover:text-primary dark:group-hover:text-white">Water</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors group">
          <span className="material-symbols-outlined text-4xl text-yellow-400">light_mode</span>
          <p className="text-xs font-medium text-center text-gray-700 dark:text-gray-300 group-hover:text-primary dark:group-hover:text-white">Sunlight</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors group">
          <span className="material-symbols-outlined text-4xl text-gray-500">science</span>
          <p className="text-xs font-medium text-center text-gray-700 dark:text-gray-300 group-hover:text-primary dark:group-hover:text-white">Fertilizer</p>
        </div>
      </div>
    </div>
  );
};

export default ToolboxPanel;
