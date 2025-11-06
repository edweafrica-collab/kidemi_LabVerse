import React from 'react';

const Stats = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
      <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-gray-900 border border-border-light/50 dark:border-border-dark">
        <p className="text-text-secondary dark:text-gray-400 text-sm font-medium leading-normal">Active Classes</p>
        <p className="text-text-primary dark:text-white tracking-light text-3xl font-bold leading-tight">4 Classes, 87 Students</p>
      </div>
      <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-gray-900 border border-border-light/50 dark:border-border-dark">
        <p className="text-text-secondary dark:text-gray-400 text-sm font-medium leading-normal">Experiments in Progress</p>
        <p className="text-text-primary dark:text-white tracking-light text-3xl font-bold leading-tight">12</p>
      </div>
      <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-gray-900 border border-border-light/50 dark:border-border-dark">
        <p className="text-text-secondary dark:text-gray-400 text-sm font-medium leading-normal">Recent Submissions</p>
        <p className="text-text-primary dark:text-white tracking-light text-3xl font-bold leading-tight">8</p>
      </div>
      <div className="flex flex-col gap-2 rounded-xl p-6 bg-accent/10 dark:bg-accent/20 border border-accent/50">
        <p className="text-accent dark:text-accent/90 text-sm font-medium leading-normal">Needs Attention</p>
        <p className="text-accent dark:text-accent font-bold tracking-light text-3xl leading-tight">3 Students</p>
      </div>
    </div>
  );
};

export default Stats;
