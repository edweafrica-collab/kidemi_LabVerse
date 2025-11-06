import React from 'react';

const KeyFinding = () => {
  return (
    <div className="p-4 @container">
      <div className="flex flex-col items-stretch justify-start rounded-xl @xl:flex-row @xl:items-start shadow-[0_4px_12px_rgba(0,0,0,0.05)] bg-card-light dark:bg-card-dark">
        <div
          className="w-full @xl:w-1/3 bg-center bg-no-repeat aspect-video @xl:aspect-square bg-cover rounded-t-xl @xl:rounded-l-xl @xl:rounded-tr-none"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA4KaU8xH3A33Ej9cwFSetYBq6QAFD7_khQXv_s8oKdBZ72q22Ng0pmpGSoPy_httH0xUGXfy6vPmRrxZccfyLac-KsA_DGbwT7ihOqIGPV0kdXXf6kwL94YJZPGXwc-s7ebQduUhNEH-3Pe0vuar6nbNRA6-GNiHGYEAW1nVGf-RQTpXdTx29-upwNhqsThrQ6gC7AVMrd2FrmxS3AEEWYJoASPW74Fj1KpR2x5nNEYpav75Wfh7feyIPEeutFGSwfnebUw1bP-gE")' }}
        ></div>
        <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-2 p-6">
          <p className="text-primary text-lg font-bold leading-tight tracking-[-0.015em]">Key Finding</p>
          <p className="text-text-light dark:text-text-dark text-2xl font-bold leading-normal">Your plant grew 5cm taller!</p>
          <p className="text-text-muted-light dark:text-text-muted-dark text-base font-normal leading-normal">Adding more water made it grow faster.</p>
        </div>
      </div>
    </div>
  );
};

export default KeyFinding;
