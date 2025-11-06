import React from 'react';

const Assignments = () => {
  return (
    <div className="bg-white dark:bg-background-dark/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
      <h2 className="text-text-light dark:text-text-dark text-2xl font-bold leading-tight tracking-[-0.015em] mb-4">My Assignments</h2>
      <div className="space-y-2">
        <div className="flex items-center gap-4 bg-background-light dark:bg-background-dark/70 p-4 min-h-[72px] rounded-lg justify-between">
          <div className="flex items-center gap-4">
            <div className="text-white flex items-center justify-center rounded-lg bg-primary shrink-0 size-12">
              <span className="material-symbols-outlined !text-3xl">volcano</span>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-text-light dark:text-text-dark text-base font-bold leading-normal line-clamp-1">Volcano Explorer Lab</p>
              <p className="text-danger text-sm font-normal leading-normal line-clamp-2">Due: October 26th</p>
            </div>
          </div>
          <div className="shrink-0">
            <div className="flex size-7 items-center justify-center">
              <div className="size-3 rounded-full bg-danger"></div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-background-light dark:bg-background-dark/70 p-4 min-h-[72px] rounded-lg justify-between">
          <div className="flex items-center gap-4">
            <div className="text-white flex items-center justify-center rounded-lg bg-success shrink-0 size-12">
              <span className="material-symbols-outlined !text-3xl">science</span>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-text-light dark:text-text-dark text-base font-bold leading-normal line-clamp-1">Chemistry Mixing 101</p>
              <p className="text-text-muted-light dark:text-text-muted-dark text-sm font-normal leading-normal line-clamp-2">Due: October 29th</p>
            </div>
          </div>
          <div className="shrink-0">
            <div className="flex size-7 items-center justify-center">
              <div className="size-3 rounded-full bg-warning"></div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-background-light dark:bg-background-dark/70 p-4 min-h-[72px] rounded-lg justify-between opacity-60">
          <div className="flex items-center gap-4">
            <div className="text-white flex items-center justify-center rounded-lg bg-gray-400 dark:bg-gray-600 shrink-0 size-12">
              <span className="material-symbols-outlined !text-3xl">potted_plant</span>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-text-light dark:text-text-dark text-base font-bold leading-normal line-clamp-1">Plant Growth Sim</p>
              <p className="text-text-muted-light dark:text-text-muted-dark text-sm font-normal leading-normal line-clamp-2">Completed!</p>
            </div>
          </div>
          <div className="shrink-0">
            <div className="flex size-7 items-center justify-center">
              <div className="size-3 rounded-full bg-success"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assignments;
