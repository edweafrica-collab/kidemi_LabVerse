import React from 'react';

const ExperimentHeading = () => {
  return (
    <div className="mb-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-4">
        <div className="flex flex-col gap-1">
          <p className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">The Magical Growing Plant</p>
          <p className="text-[#60758a] dark:text-gray-400 text-base font-normal leading-normal">Follow the steps to see your plant grow!</p>
        </div>
      </div>
      {/* ProgressBar */}
      <div className="flex flex-col gap-2">
        <div className="flex gap-6 justify-between">
          <p className="text-[#111418] dark:text-gray-300 text-sm font-medium leading-normal">Experiment Progress: Step 1 of 4</p>
        </div>
        <div className="rounded-full bg-gray-200 dark:bg-gray-700 h-2.5">
          <div className="h-2.5 rounded-full bg-primary" style={{ width: '25%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default ExperimentHeading;
