import React from 'react';

const ActivityFeed = () => {
  return (
    <div className="col-span-3 lg:col-span-2 bg-white dark:bg-gray-900 rounded-xl border border-border-light/50 dark:border-border-dark p-6">
      <h2 className="text-text-primary dark:text-white text-lg font-bold leading-tight tracking-tight">Activity Feed</h2>
      <ul className="mt-4 space-y-4">
        <li className="flex items-start gap-3">
          <div className="bg-secondary/20 dark:bg-secondary/30 rounded-full size-8 flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
          </div>
          <div className="flex flex-col">
            <p className="text-sm text-text-primary dark:text-gray-200"><b>Leo Mitchell</b> completed the 'Volcano' experiment.</p>
            <span className="text-xs text-text-secondary dark:text-gray-500">2 minutes ago</span>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <div className="bg-primary/10 dark:bg-primary/20 rounded-full size-8 flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-primary text-base">rocket_launch</span>
          </div>
          <div className="flex flex-col">
            <p className="text-sm text-text-primary dark:text-gray-200"><b>'Chemistry Fundamentals'</b> started a new assignment.</p>
            <span className="text-xs text-text-secondary dark:text-gray-500">1 hour ago</span>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <div className="bg-accent/20 dark:bg-accent/30 rounded-full size-8 flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-accent text-base">report</span>
          </div>
          <div className="flex flex-col">
            <p className="text-sm text-text-primary dark:text-gray-200"><b>Mia Garcia</b> is struggling with the 'Gravity' concept.</p>
            <span className="text-xs text-text-secondary dark:text-gray-500">3 hours ago</span>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <div className="bg-secondary/20 dark:bg-secondary/30 rounded-full size-8 flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
          </div>
          <div className="flex flex-col">
            <p className="text-sm text-text-primary dark:text-gray-200"><b>Noah Kim</b> submitted the 'Molecular Bonds' report.</p>
            <span className="text-xs text-text-secondary dark:text-gray-500">Yesterday</span>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default ActivityFeed;
