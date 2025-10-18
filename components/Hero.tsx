
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center text-center bg-cover bg-center relative">
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="relative z-10 p-6">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-orbitron uppercase tracking-wider text-white drop-shadow-lg">
          SunFixer <span className="text-cyan-400">&</span> OVM
        </h1>
        <p className="mt-4 text-lg md:text-xl lg:text-2xl text-gray-300 font-light tracking-widest uppercase drop-shadow-md">
          Soundproducer <span className="text-cyan-500/50 mx-2">|</span> Music Creator <span className="text-cyan-500/50 mx-2">|</span> Artist
        </p>
        <a 
          href="#music"
          onClick={(e) => {
              e.preventDefault();
              document.querySelector('#music')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="mt-8 inline-block bg-cyan-500 text-gray-900 font-bold uppercase tracking-widest py-3 px-8 rounded-sm border-2 border-cyan-500 hover:bg-transparent hover:text-cyan-400 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-400"
        >
          Listen Now
        </a>
      </div>
    </section>
  );
};

export default Hero;