import React from 'react';

const DataJournal = () => {
  return (
    <div className="flex flex-col gap-4 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] bg-card-light dark:bg-card-dark p-6">
      <p className="text-text-light dark:text-text-dark text-xl font-bold">My Data Journal</p>
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center bg-background-light dark:bg-background-dark p-3 rounded-lg">
          <span className="font-medium text-text-muted-light dark:text-text-muted-dark">Day 1:</span>
          <span className="font-bold text-lg text-text-light dark:text-text-dark">1.5cm</span>
        </div>
        <div className="flex justify-between items-center bg-background-light dark:bg-background-dark p-3 rounded-lg">
          <span className="font-medium text-text-muted-light dark:text-text-muted-dark">Day 2:</span>
          <span className="font-bold text-lg text-text-light dark:text-text-dark">3.0cm</span>
        </div>
        <div className="flex justify-between items-center bg-background-light dark:bg-background-dark p-3 rounded-lg">
          <span className="font-medium text-text-muted-light dark:text-text-muted-dark">Day 3:</span>
          <span className="font-bold text-lg text-text-light dark:text-text-dark">5.0cm</span>
        </div>
      </div>
    </div>
  );
};

export default DataJournal;
