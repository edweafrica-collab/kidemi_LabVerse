import React from 'react';
import Link from 'next/link';

const StudentHeader = () => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-gray-200 dark:border-gray-700 px-4 md:px-6 py-4">
      <div className="flex items-center gap-4">
        <div className="size-8 text-primary">
          <span className="material-symbols-outlined !text-4xl">science</span>
        </div>
        <h2 className="text-text-light dark:text-text-dark text-2xl font-black leading-tight tracking-[-0.015em]">Virtual Lab</h2>
      </div>
      <div className="hidden md:flex items-center gap-9">
        <Link className="text-text-light dark:text-text-dark text-base font-bold leading-normal flex items-center gap-2" href="/student-dashboard">
          <span className="material-symbols-outlined">science</span>My Labs
        </Link>
        <Link className="text-text-muted-light dark:text-text-muted-dark text-base font-bold leading-normal flex items-center gap-2" href="#">
          <span className="material-symbols-outlined">assignment</span>Assignments
        </Link>
        <Link className="text-text-muted-light dark:text-text-muted-dark text-base font-bold leading-normal flex items-center gap-2" href="#">
          <span className="material-symbols-outlined">widgets</span>My Stuff
        </Link>
      </div>
      <div className="flex flex-1 justify-end items-center gap-4">
        <button className="hidden sm:flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-primary/20 dark:bg-primary/30 text-primary text-sm font-bold leading-normal tracking-[0.015em]">
          <span className="truncate">Help</span>
        </button>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline font-bold text-text-light dark:text-text-dark">Alex</span>
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBjtgaE3GjcfKBrW89MDfva9qibBOJQa_ZERp2LnHKijggtgV3iUGQbieiHOJ0kjRr96J1Z8OmFZxdzfzjZOXeNOSkIxkKqn-mWQpRd5iDsBnEAria4rUv0ohMJeJRiLBB-FND24_QQDzkHa4DDpXE9m4oN4hfMHPnOwJn63K8malRSX4AMb-ANW-tKKyejYsgfnG1Ifd1LzGl4SYlj8q23fGa0ir8oVoCoHfi5Xu_TnJ3EnZuPtzpt1E7HtJxFGNzuEWycdF7cNwA")' }}
          ></div>
        </div>
      </div>
    </header>
  );
};

export default StudentHeader;
