import React from 'react';
import StudentHeader from '@/components/StudentHeader';
import WelcomeBanner from '@/components/WelcomeBanner';
import Assignments from '@/components/Assignments';
import Achievements from '@/components/Achievements';
import ProgressTracker from '@/components/ProgressTracker';
import LabModules from '@/components/LabModules';
import HelpButton from '@/components/HelpButton';

const StudentDashboard = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <div className="flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col w-full max-w-6xl flex-1 px-4 md:px-8">
            <StudentHeader />
            <main className="flex-grow p-4 md:p-6">
              <WelcomeBanner />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  <Assignments />
                  <Achievements />
                </div>
                <ProgressTracker />
              </div>
              <LabModules />
            </main>
          </div>
        </div>
      </div>
      <HelpButton />
    </div>
  );
};

export default StudentDashboard;
