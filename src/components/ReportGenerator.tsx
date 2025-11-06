import React from 'react';

const ReportGenerator = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 rounded-xl bg-card-light dark:bg-card-dark p-6 mx-4">
      <div className="flex-shrink-0">
        <img
          alt="Friendly robot mascot"
          className="w-32 h-32"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQt2ft5VPSdPrOviwWntx-lQxIxQQPbBHMpx8EemOv_XSTvVCzUWoTSa8Rds0OcY0rT5j2OxTimX5-lUdfT1qa8KQN3NeYcKkvLMPrlUlB67urYaoK5hvws9gOayXT5yY5o4JV6tQtTwT6WLcswi1Zw24NBmKM9jcOeBOPXXP7G5V-u8PVGBoWN90lqwjZ0xeNurtoQ2y525BBHYUibHFujisLfLVNkjmOiqtaZIr30mBS5QhDtC5Rzrr5gPLYmTR-_D5u3TxmIAY"
        />
      </div>
      <div className="flex-grow text-center sm:text-left">
        <p className="text-lg font-bold text-text-light dark:text-text-dark">Ready to share your amazing discovery?</p>
        <p className="text-sm text-text-muted-light dark:text-text-muted-dark mt-1">Look at how your numbers changed over time! Let's make a report about it.</p>
      </div>
      <button className="flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-secondary px-8 py-3 text-base font-bold text-white shadow-lg transition-transform duration-200 hover:scale-105">
        <span className="material-symbols-outlined">description</span>
        <span>Generate My Science Report</span>
      </button>
    </div>
  );
};

export default ReportGenerator;
