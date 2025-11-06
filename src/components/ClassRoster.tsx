import React from 'react';

const ClassRoster = () => {
  return (
    <div className="col-span-3 bg-white dark:bg-gray-900 rounded-xl border border-border-light/50 dark:border-border-dark p-6">
      <h2 className="text-text-primary dark:text-white text-lg font-bold leading-tight tracking-tight">Class Overview</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr>
              <th className="p-3 text-sm font-semibold text-text-secondary dark:text-gray-400">Class Name</th>
              <th className="p-3 text-sm font-semibold text-text-secondary dark:text-gray-400">Students</th>
              <th className="p-3 text-sm font-semibold text-text-secondary dark:text-gray-400">Active Experiment</th>
              <th className="p-3 text-sm font-semibold text-text-secondary dark:text-gray-400">Progress</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-border-light/50 dark:border-border-dark hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer">
              <td className="p-3 text-sm font-medium text-text-primary dark:text-gray-200">Biology 101</td>
              <td className="p-3 text-sm text-text-secondary dark:text-gray-400">22</td>
              <td className="p-3 text-sm text-text-secondary dark:text-gray-400">Volcano Eruption</td>
              <td className="p-3">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-secondary h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </td>
            </tr>
            <tr className="border-t border-border-light/50 dark:border-border-dark hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer">
              <td className="p-3 text-sm font-medium text-text-primary dark:text-gray-200">Chemistry Fundamentals</td>
              <td className="p-3 text-sm text-text-secondary dark:text-gray-400">20</td>
              <td className="p-3 text-sm text-text-secondary dark:text-gray-400">Molecular Bonds</td>
              <td className="p-3">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-secondary h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </td>
            </tr>
            <tr className="border-t border-border-light/50 dark:border-border-dark hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer">
              <td className="p-3 text-sm font-medium text-text-primary dark:text-gray-200">Physics for Kids</td>
              <td className="p-3 text-sm text-text-secondary dark:text-gray-400">25</td>
              <td className="p-3 text-sm text-text-secondary dark:text-gray-400">Gravity &amp; Motion</td>
              <td className="p-3">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-secondary h-2 rounded-full" style={{ width: '90%' }}></div>
                </div>
              </td>
            </tr>
            <tr className="border-t border-border-light/50 dark:border-border-dark hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer">
              <td className="p-3 text-sm font-medium text-text-primary dark:text-gray-200">Earth Science</td>
              <td className="p-3 text-sm text-text-secondary dark:text-gray-400">20</td>
              <td className="p-3 text-sm text-text-secondary dark:text-gray-400">Rock Formation</td>
              <td className="p-3">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-secondary h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClassRoster;
