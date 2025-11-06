import React from 'react';

const Achievements = () => {
  return (
    <div className="bg-white dark:bg-background-dark/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
      <h2 className="text-text-light dark:text-text-dark text-2xl font-bold leading-tight tracking-[-0.015em] mb-4">My Achievements</h2>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="bg-warning/20 text-warning p-4 rounded-full">
            <span className="material-symbols-outlined !text-4xl">star</span>
          </div>
          <p className="text-xs font-bold text-text-muted-light dark:text-text-muted-dark">First Lab</p>
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="bg-success/20 text-success p-4 rounded-full">
            <span className="material-symbols-outlined !text-4xl">science</span>
          </div>
          <p className="text-xs font-bold text-text-muted-light dark:text-text-muted-dark">Chem Master</p>
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="bg-primary/20 text-primary p-4 rounded-full">
            <span className="material-symbols-outlined !text-4xl">rocket_launch</span>
          </div>
          <p className="text-xs font-bold text-text-muted-light dark:text-text-muted-dark">Physics Pro</p>
        </div>
        <div className="flex flex-col items-center gap-2 text-center opacity-40">
          <div className="bg-gray-200 dark:bg-gray-700 text-gray-500 p-4 rounded-full">
            <span className="material-symbols-outlined !text-4xl">emoji_events</span>
          </div>
          <p className="text-xs font-bold text-text-muted-light dark:text-text-muted-dark">Biology Wiz</p>
        </div>
        <div className="flex flex-col items-center gap-2 text-center opacity-40">
          <div className="bg-gray-200 dark:bg-gray-700 text-gray-500 p-4 rounded-full">
            <span className="material-symbols-outlined !text-4xl">emoji_events</span>
          </div>
          <p className="text-xs font-bold text-text-muted-light dark:text-text-muted-dark">Perfect Score</p>
        </div>
      </div>
    </div>
  );
};

export default Achievements;
