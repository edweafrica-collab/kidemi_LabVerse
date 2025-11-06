import React from 'react';
import Link from 'next/link';

const SideNavBar = () => {
  return (
    <aside className="w-64 flex-shrink-0 bg-white dark:bg-gray-900 border-r border-border-light/50 dark:border-border-dark flex flex-col p-4">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3 px-2">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDbLX50XXc5d7s4XNRGGR9Bm-iK5_BqHb_XPPSaOLpd_S6BtRiw-BUhUqYR2VgQ97ue2H8XsDHhEMNjfNQTwfUIMe1VQZAJpvlQomOYp1DGZ1nC1SHmHhKtqPMf8kVMFuqLS81oCJSiv2buuLNq_DipUgL7gdWOL9aQxIy_Ws3i-H64aKvetQUfBB5uEVtAxqjbTIL_GZXb5FnuWQCkYD5fIciVQg1OG7O9WwM9vmk1empbqRzEvSe0qbsn0h7qV6lph9QJJUW5Htc")' }}
          ></div>
          <div className="flex flex-col">
            <h1 className="text-text-primary dark:text-white text-base font-bold leading-normal">Virtual Labs Inc.</h1>
            <p className="text-text-secondary dark:text-gray-400 text-sm font-normal leading-normal">Teacher Portal</p>
          </div>
        </div>
        <nav className="flex flex-col gap-2 mt-6">
          <Link className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary dark:bg-primary/20" href="/dashboard">
            <span className="material-symbols-outlined text-primary">dashboard</span>
            <p className="text-sm font-bold leading-normal">Dashboard</p>
          </Link>
          <Link className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-text-primary dark:text-gray-300" href="#">
            <span className="material-symbols-outlined">groups</span>
            <p className="text-sm font-medium leading-normal">Classes</p>
          </Link>
          <Link className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-text-primary dark:text-gray-300" href="/experiment-hub">
            <span className="material-symbols-outlined">science</span>
            <p className="text-sm font-medium leading-normal">Experiments</p>
          </Link>
          <Link className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-text-primary dark:text-gray-300" href="#">
            <span className="material-symbols-outlined">bar_chart</span>
            <p className="text-sm font-medium leading-normal">Reports</p>
          </Link>
          <Link className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-text-primary dark:text-gray-300" href="#">
            <span className="material-symbols-outlined">library_books</span>
            <p className="text-sm font-medium leading-normal">Resources</p>
          </Link>
        </nav>
      </div>
      <div className="mt-auto flex flex-col gap-1">
        <Link className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-text-primary dark:text-gray-300" href="#">
          <span className="material-symbols-outlined">settings</span>
          <p className="text-sm font-medium leading-normal">Account Settings</p>
        </Link>
        <Link className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-text-primary dark:text-gray-300" href="#">
          <span className="material-symbols-outlined">logout</span>
          <p className="text-sm font-medium leading-normal">Log Out</p>
        </Link>
      </div>
    </aside>
  );
};

export default SideNavBar;
