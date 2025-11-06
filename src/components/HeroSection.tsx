import React from 'react';

const HeroSection = () => {
  return (
    <div className="flex flex-col md:flex-row-reverse items-center gap-8 px-4 py-10 rounded-xl bg-primary/10 dark:bg-primary/20">
      <div className="w-full md:w-1/2">
        <img
          className="w-full h-auto object-cover rounded-lg aspect-video md:aspect-square"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBt7OjQOsyQRXtb1zjB28DYmjw8tXDzBbTaYS7G15DpcPiW0Y2k_vlObRjrvvkVHME3kK30lGlOolQ3cA2G13ERDsOcre9zbvoWFj03iaot3c6rkzk4w0K3yWtCehAcpTQxHiRwDy2minO6luso0Uv2SwOgnfeESJ8uCxS6kkz89oCl9Xkbb0JbWaTWC-vdTL5hCQi5k9R4-6Nnk5tHCxXgH1G8pHOTdq0DRunGeOQ4-VYahFqUkmMxwfIjn6SoJQGDq8fS01w4mYM"
        />
      </div>
      <div className="flex flex-col gap-6 md:w-1/2 text-center md:text-left">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">
            Welcome to the Virtual Lab!
          </h1>
          <h2 className="text-base md:text-lg text-text-muted-light dark:text-text-muted-dark">
            Explore, discover, and have fun with science!
          </h2>
        </div>
        <button className="flex self-center md:self-start min-w-[84px] max-w-sm cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-primary text-white text-base font-bold shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all">
          <span className="truncate">Get Started</span>
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
