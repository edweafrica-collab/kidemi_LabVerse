import React from 'react';

const SearchBar = () => {
  return (
    <div className="mt-8">
      <label className="flex flex-col min-w-40 h-12 w-full">
        <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
          <div className="text-text-secondary dark:text-gray-400 flex border border-border-light dark:border-border-dark bg-white dark:bg-gray-800 items-center justify-center pl-4 rounded-l-lg border-r-0">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input
            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-primary dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-white dark:bg-gray-800 h-full placeholder:text-text-secondary dark:placeholder:text-gray-500 px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
            placeholder="Search for students, classes, or experiments"
            value=""
          />
        </div>
      </label>
    </div>
  );
};

export default SearchBar;
