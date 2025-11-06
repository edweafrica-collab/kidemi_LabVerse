import React from 'react';
import ResultsHeader from '@/components/ResultsHeader';
import KeyFinding from '@/components/KeyFinding';
import FindingsChart from '@/components/FindingsChart';
import DataJournal from '@/components/DataJournal';
import ReportGenerator from '@/components/ReportGenerator';

const ExperimentResultsPage = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col w-full max-w-[960px] flex-1">
            <ResultsHeader />
            <main className="flex flex-col gap-6 py-6">
              <div className="flex flex-wrap justify-between gap-3 px-4">
                <p className="text-text-light dark:text-text-dark text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">My Experiment Results</p>
              </div>
              <div className="px-4">
                <div className="bg-primary/10 dark:bg-primary/20 p-6 rounded-xl border border-primary/20 dark:border-primary/30">
                  <h1 className="text-primary text-[32px] font-bold leading-tight text-left">The Magical Growing Bean Plant</h1>
                </div>
              </div>
              <KeyFinding />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 px-4 py-2">
                <FindingsChart />
                <DataJournal />
              </div>
              <ReportGenerator />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperimentResultsPage;
