import React from 'react';

const Footer = () => {
  return (
    <footer className="flex justify-center border-t border-gray-200/50 dark:border-gray-700/50 bg-background-light dark:bg-background-dark mt-12">
      <div className="w-full max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-6">
        <p className="text-sm text-text-muted-light dark:text-text-muted-dark">© 2024 Virtual Lab. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a className="text-sm text-text-muted-light dark:text-text-muted-dark hover:text-primary transition-colors" href="#">About Us</a>
          <a className="text-sm text-text-muted-light dark:text-text-muted-dark hover:text-primary transition-colors" href="#">For Parents</a>
          <a className="text-sm text-text-muted-light dark:text-text-muted-dark hover:text-primary transition-colors" href="#">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
