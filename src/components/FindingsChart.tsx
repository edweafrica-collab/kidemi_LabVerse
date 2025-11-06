import React from 'react';

const FindingsChart = () => {
  return (
    <div className="flex flex-col gap-4 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] bg-card-light dark:bg-card-dark p-6 lg:col-span-2">
      <p className="text-text-light dark:text-text-dark text-xl font-bold">Our Findings</p>
      <div className="flex items-baseline gap-2">
        <p className="text-primary tracking-light text-5xl font-bold leading-tight">5cm</p>
        <div className="flex items-center gap-1">
          <p className="text-text-muted-light dark:text-text-muted-dark text-base font-normal leading-normal">Last 3 Days</p>
          <p className="text-success text-base font-medium leading-normal">+2cm</p>
        </div>
      </div>
      <div className="grid min-h-[180px] grid-flow-col gap-6 grid-rows-[1fr_auto] items-end justify-items-center pt-4">
        <div className="bg-primary/20 dark:bg-primary/40 rounded-t-lg w-full" style={{ height: '25%' }}></div>
        <p className="text-text-muted-light dark:text-text-muted-dark text-sm font-bold leading-normal">Day 1</p>
        <div className="bg-primary/40 dark:bg-primary/60 rounded-t-lg w-full" style={{ height: '60%' }}></div>
        <p className="text-text-muted-light dark:text-text-muted-dark text-sm font-bold leading-normal">Day 2</p>
        <div className="bg-primary rounded-t-lg w-full" style={{ height: '100%' }}></div>
        <p className="text-text-muted-light dark:text-text-muted-dark text-sm font-bold leading-normal">Day 3</p>
      </div>
    </div>
  );
};

export default FindingsChart;
