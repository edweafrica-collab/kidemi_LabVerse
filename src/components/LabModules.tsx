import React from 'react';

const LabModules = () => {
  return (
    <div className="mt-10">
      <h2 className="text-text-light dark:text-text-dark text-2xl font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Explore Lab Modules</h2>
      <div className="flex gap-6 overflow-x-auto p-4 -mx-4 snap-x snap-mandatory" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <div className="flex flex-col w-64 bg-white dark:bg-background-dark/50 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shrink-0 snap-center">
          <div
            className="h-32 bg-cover bg-center"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDrwQg42BV0mpRFX7FkxpGQh5eWtMFuBmkCr1W0zxz_Wg713tQToZe7MkS7Pued3BLxhuQLSQ17ZYsz937zjPyDc84Cb_ek1R_aeWFaxJMnHHPolNKmjPMhL5hbPQK6YMsM3cyg4CUEks42PNyN2Re0qNb4vZYVGPOzKp-w8383G4dJ1K0mtecqB_X-oQUL1spG0q8h0NgJz4T8HJ68pMUN-oTJ5iVdVbfv0-DmmXPlLeOA6GMFepnH_ktYvf5qCWh9X6L9nGgQ3jk')" }}
          ></div>
          <div className="p-4 flex flex-col flex-grow">
            <h3 className="font-bold text-lg text-text-light dark:text-text-dark">Cell Explorer</h3>
            <p className="text-sm text-text-muted-light dark:text-text-muted-dark mt-1 mb-4 flex-grow">Dive into the microscopic world of cells.</p>
            <button className="w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]">Launch</button>
          </div>
        </div>
        <div className="flex flex-col w-64 bg-white dark:bg-background-dark/50 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shrink-0 snap-center">
          <div
            className="h-32 bg-cover bg-center"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD-aR4Nmu_MFDTVkqTxIeNiEGND4kHSJtR4P6fiIFdjuH1jRttxCbVDJSpca1iGOyeThQITgUeLykIBi1PMKS_ughnz8eDAghhVD8tFgmqLUpe8SsXj8wyk2_6PWoe3IFaF6-rCkyxYBq1p9qYwfgIX56A1FQq3tSIC0PsfmKHk7Oz8ILskck_2_Ia1Y82pJRaEVmyQR4OE005_IluwO9uqCE1z-NxgdwoyjtoUHKDSz0zaqF5Jo62hIY-3Y6HxalQeXweEhbswP9g')" }}
          ></div>
          <div className="p-4 flex flex-col flex-grow">
            <h3 className="font-bold text-lg text-text-light dark:text-text-dark">Solar System Tour</h3>
            <p className="text-sm text-text-muted-light dark:text-text-muted-dark mt-1 mb-4 flex-grow">Journey through our solar system and beyond.</p>
            <button className="w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]">Launch</button>
          </div>
        </div>
        <div className="flex flex-col w-64 bg-white dark:bg-background-dark/50 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shrink-0 snap-center">
          <div
            className="h-32 bg-cover bg-center"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBlX62CVMpnt2OzficZrUV6wkpLifpvh0wWWZvECp8koxoBROTGN9PzX2Yea_HuN3jUfPzCTrtNciMqWEbZIkZwmnUKpikfperH9PLXG85FZkRj9rAKj4MLRWE2yXsOeW7QHCR65IFuZNoAPpsxEWSN2XWJvO4PdudHvm3Hm2xR7Dk7mQjv-tfXbiCa1Vmzu91ipLdvowrEcz1QCyImrCygguZRaIEqi4pYrZyQaWHMEhyHlvAlrxYTdfZG-PTc7iG4aprj_ITNDpo')" }}
          ></div>
          <div className="p-4 flex flex-col flex-grow">
            <h3 className="font-bold text-lg text-text-light dark:text-text-dark">Crazy Chemistry</h3>
            <p className="text-sm text-text-muted-light dark:text-text-muted-dark mt-1 mb-4 flex-grow">Mix potions and see explosive results!</p>
            <button className="w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]">Launch</button>
          </div>
        </div>
        <div className="flex flex-col w-64 bg-white dark:bg-background-dark/50 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shrink-0 snap-center">
          <div
            className="h-32 bg-cover bg-center"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDvEKuYJeyFFYSYRRBQ2NA1WnDE2J6yRaMm0GSUEfGkDizYmZQpB_TLWZp2Wt8fWjcavpb4ozaiAi1QeJVHroSWrl9EX-iJRYBAJkqB7PmA8SOu3rV7mk4w1mbjM_QNbQE9KjDYsp0Xubvq2LsdmGQHvrQQVBjR7uK0qhvoC1_kgetQVhGZBolo6neigwAg8Hwmn9r-3oGSGeaD1huq_yrHg6vDAPeUWt0GFInv5mFdy5eYSX0CQcwqINeNylyL-d5Y74JJ7DoMYzM')" }}
          ></div>
          <div className="p-4 flex flex-col flex-grow">
            <h3 className="font-bold text-lg text-text-light dark:text-text-dark">Ecosystem Builder</h3>
            <p className="text-sm text-text-muted-light dark:text-text-muted-dark mt-1 mb-4 flex-grow">Create and balance your own virtual ecosystem.</p>
            <button className="w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]">Launch</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabModules;
