import React from 'react';

const PageHeading = () => {
  return (
    <div className="flex flex-wrap justify-between items-center gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-text-primary dark:text-white text-3xl font-bold tracking-tight">Good Morning, Ms. Davison!</p>
        <p className="text-text-secondary dark:text-gray-400 text-base font-normal leading-normal">Here’s a summary of your class activities today.</p>
      </div>
      <button className="flex items-center justify-center gap-2 overflow-hidden rounded-lg h-11 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors">
        <span className="material-symbols-outlined text-base">add_circle</span>
        <span className="truncate">Assign New Experiment</span>
      </button>
    </div>
  );
};

export default PageHeading;
