import React from 'react';
import SideNavBar from '@/components/SideNavBar';
import PageHeading from '@/components/PageHeading';
import SearchBar from '@/components/SearchBar';
import Stats from '@/components/Stats';
import ClassRoster from '@/components/ClassRoster';
import ActivityFeed from '@/components/ActivityFeed';

const TeacherDashboard = () => {
  return (
    <div className="flex min-h-screen">
      <SideNavBar />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <PageHeading />
          <SearchBar />
          <Stats />
          <div className="grid grid-cols-3 lg:grid-cols-5 gap-6 mt-8">
            <ClassRoster />
            <ActivityFeed />
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeacherDashboard;
