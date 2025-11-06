import React from 'react';
import HubHeader from '@/components/HubHeader';
import HeroSection from '@/components/HeroSection';
import SearchAndTabs from '@/components/SearchAndTabs';
import ExperimentGrid from '@/components/ExperimentGrid';
import Footer from '@/components/Footer';

const ExperimentHub = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <HubHeader />
      <main className="flex flex-1 justify-center">
        <div className="flex w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8 py-10">
          <HeroSection />
          <SearchAndTabs />
          <ExperimentGrid />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ExperimentHub;
