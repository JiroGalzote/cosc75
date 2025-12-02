'use client'; // This tells Next.js this is a client component

import MoodSelector from './MoodSelector';

export default function Home() {
  return (
    <div className="max-w-7xl w-full mx-auto">
      <header className="text-center py-5">
        <h1 className="text-4xl md:text-5xl font-semibold mb-2 bg-gradient-to-r from-pink-200 to-pink-500 bg-clip-text text-transparent">
          What mood are you in?
        </h1>
        <p className="text-xl opacity-80 mb-10">
          Select your current vibe and we  match it with the perfect playlist
        </p>
      </header>
      
      <MoodSelector />
    </div>
  );
}