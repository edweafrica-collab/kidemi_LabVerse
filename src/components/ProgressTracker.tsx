import React from 'react';

const ProgressTracker = () => {
  return (
    <div className="lg:col-span-1 bg-white dark:bg-background-dark/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
      <h2 className="text-text-light dark:text-text-dark text-2xl font-bold leading-tight tracking-[-0.015em] mb-4">Progress Tracker</h2>
      <div className="space-y-5">
        <div>
          <div className="flex justify-between items-center mb-1">
            <p className="font-bold text-text-light dark:text-text-dark">Biology</p>
            <p className="text-sm font-bold text-success">80%</p>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
            <div className="bg-success h-4 rounded-full" style={{ width: '80%' }}></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between items-center mb-1">
            <p className="font-bold text-text-light dark:text-text-dark">Chemistry</p>
            <p className="text-sm font-bold text-warning">45%</p>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
            <div className="bg-warning h-4 rounded-full" style={{ width: '45%' }}></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between items-center mb-1">
            <p className="font-bold text-text-light dark:text-text-dark">Physics</p>
            <p className="text-sm font-bold text-primary">60%</p>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
            <div className="bg-primary h-4 rounded-full" style={{ width: '60%' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
