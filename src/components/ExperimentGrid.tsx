import React from 'react';

const ExperimentGrid = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4 mt-6">
      {/* Experiment Card 1 */}
      <div className="flex flex-col gap-4 p-4 rounded-xl bg-background-light dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
        <div
          className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBU5PuNoeP3JwaKm7ZNuMAArXcA7RRK65tujxLwCuzg5ZCxBlMJ_9A7jw7gRIL93azfjrwsDISqWVy_SojZqls4PgP-zhkwBNcATZFXXv6SgJOftdN6ydcXwcbQpM31rE1MH1EdVU9tIyM3o9Cc7xcD1e_m65UE_igGxjvApaeeTNArjJXFankF6qNc3LYtEDvQe-Qbb8SeBp4usLzVDcNLjeS3MIeadJw7HgmNJlrdOia7Cdh7G0SKYylkZJXHVoRDxER9PiI2XAE")' }}
        ></div>
        <div className="flex flex-col gap-2 flex-grow">
          <p className="text-lg font-bold">Volcano Eruption</p>
          <p className="text-sm text-text-muted-light dark:text-text-muted-dark">Make your own volcano erupt!</p>
        </div>
        <button className="mt-auto flex w-full items-center justify-center rounded-lg h-10 px-4 bg-accent text-white text-sm font-bold hover:bg-accent/90 transition-colors">Start Experiment</button>
      </div>
      {/* Experiment Card 2 */}
      <div className="flex flex-col gap-4 p-4 rounded-xl bg-background-light dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
        <div
          className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCzC-l6UzYi6MRO0P26f9heqZqVAU_3Bksj0NfNCCTtEy6XDc29y1ez86NAOOAdGb9YH51ANnFRMxNN5oiaf85Aj6cqgsLmODB84I_QRdjIFTxDIoOo7b58AQIf2c8NI27_NuB-rFyp525iMuk5UMwoBSLDxDxU3JYJqcpX8CHw9O7JNXB5KvT7ZvuJ77g5294dZXpAWLJ-NabxtS-I9Jc3XtMcuyY_LZD4OZAKFbocgj2I9FpD3zJlqOBt-WBPiLj4WKG5qooKiy0")' }}
        ></div>
        <div className="flex flex-col gap-2 flex-grow">
          <p className="text-lg font-bold">Plant Growth</p>
          <p className="text-sm text-text-muted-light dark:text-text-muted-dark">See how a tiny seed grows into a big plant!</p>
        </div>
        <button className="mt-auto flex w-full items-center justify-center rounded-lg h-10 px-4 bg-accent text-white text-sm font-bold hover:bg-accent/90 transition-colors">Start Experiment</button>
      </div>
      {/* Experiment Card 3 */}
      <div className="flex flex-col gap-4 p-4 rounded-xl bg-background-light dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
        <div
          className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBITjqJZ26a_JGqv78wxeJpgaiUDd8wpIW_YKGfOk0wGap0wGRwKop-S7IGZrnRmpAZMtHKwcoskD75uy-vUGdyhJaS_pTGywwHqtlVVrHLu2WuG0xOckzM7F3HpyP1V42yQqVPcPYf-eoDjD6u9MJWv9VPZHllGVh-CK1UvYhDWjYhEeACBy1NZUGTn2srdjtMiqeo4b-kvYbIVN0j8-GRpLlKRFnY0Mlh9PG-2y1twZ3yXWRdL-Vox7dvtepr271YK96reDc8TF8")' }}
        ></div>
        <div className="flex flex-col gap-2 flex-grow">
          <p className="text-lg font-bold">Build a Circuit</p>
          <p className="text-sm text-text-muted-light dark:text-text-muted-dark">Learn how to light up a bulb with electricity.</p>
        </div>
        <button className="mt-auto flex w-full items-center justify-center rounded-lg h-10 px-4 bg-accent text-white text-sm font-bold hover:bg-accent/90 transition-colors">Start Experiment</button>
      </div>
      {/* Experiment Card 4 */}
      <div className="flex flex-col gap-4 p-4 rounded-xl bg-background-light dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
        <div
          className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAfGnT4V-CsUQn_hmuaTEjatd6M9YLS8M-rzfWZUr6VYlZKV9BEdj_Cfh0q1CPQvXXJjhcs4BN7d02hRJRJbLvQwVDtp5_pv14wZlR2EJXMsb6cmgaHMCDPYEfO5LHgU8Lt2PMu8_cxUJBWiLTcgOgMwDhw3C7g3Ah6tJ3d3TaNCHQr5Wklzly6ojGAA5MY2RbK11RoIS7CyLFtHjNKLY2O5RfVMBJ6w_W4O-0IN81QBBHXT0GT5vobVjn4lKaD0NHVpHAaIB1txyI")' }}
        ></div>
        <div className="flex flex-col gap-2 flex-grow">
          <p className="text-lg font-bold">Mixing Colors</p>
          <p className="text-sm text-text-muted-light dark:text-text-muted-dark">Discover what happens when you mix different colors.</p>
        </div>
        <button className="mt-auto flex w-full items-center justify-center rounded-lg h-10 px-4 bg-accent text-white text-sm font-bold hover:bg-accent/90 transition-colors">Start Experiment</button>
      </div>
      {/* Experiment Card 5 */}
      <div className="flex flex-col gap-4 p-4 rounded-xl bg-background-light dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
        <div
          className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCOGPzWQPbhpEqghZA87kbPmek3mESnWjARKJQSTxmZTmZGgyZlCVh3lSIpFLVnuvJNKIT2t-DedXSwzPFOZ30yGNAjFwTtgVcW6oT9x9BAMS8zZV-oDTQpHlUpmSQ2sxquPigHlNCBQGTeeVxiuWllGMU4chy7O1EXsC0XFLiREN5p1SGpUk8E9mkqvQmXdUfgHC5dv3xFsJcJ6QNnqXWMvb5GElyHAHdxXSdZMP1tIqJEWObDJxaWAj2QvamwCCghmAsmzlGpRTs")' }}
        ></div>
        <div className="flex flex-col gap-2 flex-grow">
          <p className="text-lg font-bold">The Water Cycle</p>
          <p className="text-sm text-text-muted-light dark:text-text-muted-dark">Follow a drop of water on its amazing journey.</p>
        </div>
        <button className="mt-auto flex w-full items-center justify-center rounded-lg h-10 px-4 bg-accent text-white text-sm font-bold hover:bg-accent/90 transition-colors">Start Experiment</button>
      </div>
      {/* Experiment Card 6 */}
      <div className="flex flex-col gap-4 p-4 rounded-xl bg-background-light dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
        <div
          className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAi3on-7tvK1xS1OcZvmuGnPJUS08PaS14MHSWqFkwAm9Bxobmrq2ReTH_b6CyrNwHZC8fqtPoBnIT2jm595HZKvByWKHLwM7o6Chw1xItXUE-t1M9cuQ66cV5Hxd0gXpPH8dJSbsMpiIsbOiiRjhNbxsOurnN5WEWgb0EGvTKQ_h15KmoD3B8cpmGtcFhdF3NxUaj70qWo0AveZ-y0rtDcY3k6ZJGZi2nxa89_3v64o41iTeE5DsOnzWu98uUBKP5KBaOX4FMjJUQ")' }}
        ></div>
        <div className="flex flex-col gap-2 flex-grow">
          <p className="text-lg font-bold">Gravity Drop</p>
          <p className="text-sm text-text-muted-light dark:text-text-muted-dark">Find out which objects fall the fastest!</p>
        </div>
        <button className="mt-auto flex w-full items-center justify-center rounded-lg h-10 px-4 bg-accent text-white text-sm font-bold hover:bg-accent/90 transition-colors">Start Experiment</button>
      </div>
      {/* Experiment Card 7 */}
      <div className="flex flex-col gap-4 p-4 rounded-xl bg-background-light dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
        <div
          className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCMauB77DjmyO1buRIYAZcsI55jixpOTdE2eSUCQ5GI1B24bRjgw8_DmXyqhx6BkyV6tgeVc9DO7BvtG94rMFXsCllW-xWogwwYmVF9lLck6-i2Vf-WHGLYTa5Y6YHMNMdb3KZB1z0nZfu3Dl8iK5g1zRUrueOM51fEpG2tBB25BcaL1VEOsUI0tAlQQQv9U8XYfto1G_sMlnQIcIaNNun2EjUfRXD3p5Fmbf_yPl8bKj-ZEA0ONehuLLPaZrlT0nuMYMcj7YnJmas")' }}
        ></div>
        <div className="flex flex-col gap-2 flex-grow">
          <p className="text-lg font-bold">Solar System Explorer</p>
          <p className="text-sm text-text-muted-light dark:text-text-muted-dark">Take a tour of the planets in our solar system.</p>
        </div>
        <button className="mt-auto flex w-full items-center justify-center rounded-lg h-10 px-4 bg-accent text-white text-sm font-bold hover:bg-accent/90 transition-colors">Start Experiment</button>
      </div>
      {/* Experiment Card 8 */}
      <div className="flex flex-col gap-4 p-4 rounded-xl bg-background-light dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
        <div
          className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB4_Kytu9ExiNA9OD-IN87lnD8SRZUkJkRMcxCu1OsYzQ1hGdm-EAGtQK76NcxUiuhEZlT5zlR6RyccGajl0VLppu_68nkBlw6UHUXtr2nxStagKIXLs8PjEHMmDDruiBFvVrBwhBrj1WFktbFbi6_-lWALQpGkkDIpd7Fw8VSP8fn7b-vUD6xZ4tIIJUgmRDBRlMIe7BMfIWXy4J8FdaRSJJmxXqRB8stYx2giqJWHid91z8naZE6D5YUyHVvqDyEEtuGFYFK04IU")' }}
        ></div>
        <div className="flex flex-col gap-2 flex-grow">
          <p className="text-lg font-bold">Inside a Cell</p>
          <p className="text-sm text-text-muted-light dark:text-text-muted-dark">Discover the tiny parts that make up living things.</p>
        </div>
        <button className="mt-auto flex w-full items-center justify-center rounded-lg h-10 px-4 bg-accent text-white text-sm font-bold hover:bg-accent/90 transition-colors">Start Experiment</button>
      </div>
    </div>
  );
};

export default ExperimentGrid;
