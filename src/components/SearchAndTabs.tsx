import React from 'react';

const SearchAndTabs = () => {
  return (
    <div className="mt-12 space-y-6">
      <div className="px-4">
        <label className="flex flex-col w-full">
          <div className="flex w-full flex-1 items-stretch rounded-full h-14 bg-background-light dark:bg-background-dark border border-gray-200/80 dark:border-gray-700/80 shadow-sm">
            <div className="text-text-muted-light dark:text-text-muted-dark flex items-center justify-center pl-5">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-text-light dark:text-text-dark focus:outline-0 focus:ring-0 border-none bg-transparent h-full placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark px-4 pl-3 text-base font-normal leading-normal"
              placeholder="Search for an experiment..."
              value=""
            />
          </div>
        </label>
      </div>
      <div>
        <div className="flex border-b border-gray-200/80 dark:border-gray-700/80 px-4 gap-4 sm:gap-8 overflow-x-auto">
          <a className="flex shrink-0 flex-col items-center justify-center border-b-[3px] border-b-primary pb-3 pt-4" href="#">
            <p className="text-primary text-sm font-bold tracking-wide">All</p>
          </a>
          <a
            className="flex shrink-0 flex-col items-center justify-center border-b-[3px] border-b-transparent text-text-muted-light dark:text-text-muted-dark hover:text-primary hover:border-b-primary/50 transition-all pb-3 pt-4"
            href="#"
          >
            <p className="text-sm font-bold tracking-wide">Physics</p>
          </a>
          <a
            className="flex shrink-0 flex-col items-center justify-center border-b-[3px] border-b-transparent text-text-muted-light dark:text-text-muted-dark hover:text-primary hover:border-b-primary/50 transition-all pb-3 pt-4"
            href="#"
          >
            <p className="text-sm font-bold tracking-wide">Chemistry</p>
          </a>
          <a
            className="flex shrink-0 flex-col items-center justify-center border-b-[3px] border-b-transparent text-text-muted-light dark:text-text-muted-dark hover:text-primary hover:border-b-primary/50 transition-all pb-3 pt-4"
            href="#"
          >
            <p className="text-sm font-bold tracking-wide">Biology</p>
          </a>
          <a
            className="flex shrink-0 flex-col items-center justify-center border-b-[3px] border-b-transparent text-text-muted-light dark:text-text-muted-dark hover:text-primary hover:border-b-primary/50 transition-all pb-3 pt-4"
            href="#"
          >
            <p className="text-sm font-bold tracking-wide">Earth Science</p>
          </a>
        </div>
      </div>
    </div>
  );
};

export default SearchAndTabs;
