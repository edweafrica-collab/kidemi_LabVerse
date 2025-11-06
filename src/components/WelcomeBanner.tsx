import React from 'react';

const WelcomeBanner = () => {
  return (
    <div className="flex flex-wrap justify-between gap-6 items-center mb-8">
      <div className="flex min-w-72 flex-col gap-2">
        <p className="text-text-light dark:text-text-dark text-5xl font-black leading-tight tracking-[-0.033em]">Welcome back, Alex!</p>
        <p className="text-text-muted-light dark:text-text-muted-dark text-xl font-normal leading-normal">Ready for your next science adventure?</p>
      </div>
      <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-8 bg-primary text-white gap-3 text-lg font-bold leading-normal tracking-[0.015em] shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-shadow">
        <span className="material-symbols-outlined !text-3xl">play_circle</span>
        <span className="truncate">Start Next Lab</span>
      </button>
    </div>
  );
};

export default WelcomeBanner;
