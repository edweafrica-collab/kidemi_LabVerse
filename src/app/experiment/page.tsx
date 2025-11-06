import React from 'react';
import TopNavBar from '@/components/TopNavBar';
import ExperimentHeading from '@/components/ExperimentHeading';
import InstructionsPanel from '@/components/InstructionsPanel';
import ToolboxPanel from '@/components/ToolboxPanel';
import MediaPlayer from '@/components/MediaPlayer';
import ToolBar from '@/components/ToolBar';

const ExperimentView = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <TopNavBar />
      <main className="flex flex-col flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ExperimentHeading />
        <div className="flex flex-col lg:flex-row gap-6 flex-1">
          <aside className="w-full lg:w-1/3 xl:w-1/4 flex flex-col gap-6">
            <InstructionsPanel />
            <ToolboxPanel />
          </aside>
          <div className="w-full lg:w-2/3 xl:w-3/4 flex flex-col">
            <MediaPlayer />
            <ToolBar />
          </div>
        </div>
      </main>
    </div>
  );
};

export default ExperimentView;
