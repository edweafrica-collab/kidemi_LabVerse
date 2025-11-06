import React from 'react';

const MediaPlayer = () => {
  return (
    <div className="relative flex-1">
      <div
        className="absolute inset-0 flex items-center justify-center bg-[#111418] bg-cover bg-center aspect-video rounded-xl"
        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC0C9FoVLZe90oktKG4eOaJGSHgvIokNyUP7dr8H2r0YiBzTSW04KGcZrwk2xjQ2j7TivIcHUWmunxgtNyzNGeTgJgZ7t-9HmfegrRgiyB-z0a0m344VrhXdFnm7VpoKr-KMJ44to63KPyMnD3vde5JSJjenM2GuYgmI04zc33BxDXY5QeeG8nLzK7kgx0sOwM6QDaAq9LGfWh6wfUHe_0lVTfxGj7JaHOrkfzmG6B1xHw3hslZTT6RN86C1h-U4xFZMZfrUCG56-c")' }}
      >
        <button className="flex shrink-0 items-center justify-center rounded-full size-20 bg-black/50 text-white backdrop-blur-sm hover:bg-black/70">
          <span className="material-symbols-outlined text-6xl">play_arrow</span>
        </button>
      </div>
    </div>
  );
};

export default MediaPlayer;
