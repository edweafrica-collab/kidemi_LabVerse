import React from 'react';
import Link from 'next/link';

const HubHeader = () => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-center border-b border-gray-200/50 dark:border-gray-700/50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
      <div className="flex items-center justify-between w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
        <Link href="/experiment-hub" className="flex items-center gap-4">
          <div className="text-primary size-7">
            <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.0001 2.00004C13.2554 2.00004 14.4587 2.36838 15.5113 3.06174C16.564 3.7551 17.4339 4.74833 17.9999 5.92864L18.0001 5.92854L19.4141 4.51454L20.8281 5.92854L16.5861 10.1715L12.0001 5.58554V2.00004ZM12.0001 5.58554L7.41406 10.1715L3.17106 5.92854L4.58506 4.51454L6.00006 5.92854C6.56611 4.74823 7.43598 3.75497 8.48866 3.06163C9.54134 2.36829 10.7446 2.00004 12.0001 2.00004V5.58554ZM12.0001 10.414L16.5861 15.0001L20.8281 19.2421L19.4141 20.6561L18.0001 19.2421C17.434 20.4224 16.5642 21.4157 15.5115 22.109C14.4588 22.8023 13.2556 23.1706 12.0001 23.1706V19.5851L12.0001 10.414ZM12.0001 19.5851V23.1706C10.7446 23.1706 9.54134 22.8023 8.48866 22.109C7.43598 21.4157 6.56611 20.4224 6.00006 19.2421L4.58606 20.6561L3.17206 19.2421L7.41406 15.0001L12.0001 19.5851Z"></path>
            </svg>
          </div>
          <h2 className="text-xl font-bold">Virtual Lab</h2>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/experiment-hub">Home</Link>
          <Link className="text-sm font-medium text-text-muted-light dark:text-text-muted-dark hover:text-primary transition-colors" href="#">My Progress</Link>
          <Link className="text-sm font-medium text-text-muted-light dark:text-text-muted-dark hover:text-primary transition-colors" href="#">Help</Link>
        </nav>
        <div className="flex items-center gap-4">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBSYPY9BhP81Pwa0KqXytZ68xMbjcMs0I065oL7OrpsQJip8M1L9Zliz9mlWML_IFpoGRNfeIG7goQkBtT1h96MHplSlhL2hkx7zIblWy96v6tud9QrprSzlBEBIe_bM70fRwpR_cLm2mVfowLes_zF0-nGZWb3LBf1_8qkHBRZfg7fjP0DB4y2RiTTkw0Z3CIrpblY8YriUmzngXZH2TjNHA60kr7Tn7Z22jZIVQ0wvcMlXwEtlipq-zDPdUunyEKN2iCBt1EADlM")' }}
          ></div>
        </div>
      </div>
    </header>
  );
};

export default HubHeader;
