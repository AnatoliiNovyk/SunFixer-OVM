import React from 'react';
import { CORE64_LABEL_INFO } from '../constants';
import { CheckCircleIcon } from './Icons';

const Core64Section: React.FC = () => {
  const { name, tagline, description, philosophy, websiteUrl } = CORE64_LABEL_INFO;

  return (
    <section id="label" className="py-20 md:py-32 bg-black/20">
      <div className="container mx-auto px-6">
        <h2 data-reveal="fade" data-parallax data-parallax-speed="0.15" className="text-4xl font-bold text-center mb-16 font-orbitron uppercase text-white">
          Our <span className="text-cyan-400">Label</span>
        </h2>
        <div data-reveal="scale" className="max-w-5xl mx-auto bg-gray-800/50 backdrop-blur-sm border border-cyan-500/10 shadow-2xl shadow-cyan-900/20 rounded-lg p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Logo & Name */}
          <div className="flex-shrink-0 flex flex-col items-center text-center">
            <div 
              className="w-40 h-40 md:w-48 md:h-48 border-4 border-cyan-500 bg-gray-900/50 flex items-center justify-center rounded-full"
              data-parallax
              data-parallax-speed="-0.1"
            >
              <span className="font-orbitron font-black text-6xl md:text-7xl text-white" style={{ textShadow: '0 0 15px #22d3ee' }}>
                C64
              </span>
            </div>
            <h3 className="text-2xl font-bold font-orbitron mt-4 text-white">{name}</h3>
            <p className="text-cyan-400 font-semibold">{tagline}</p>
          </div>

          {/* Details */}
          <div className="md:border-l md:border-gray-700/50 md:pl-12">
            <p className="text-gray-300 leading-relaxed mb-6">
              {description}
            </p>
            <ul className="space-y-3 mb-8">
              {philosophy.map((point, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircleIcon className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-gray-300">{point}</span>
                </li>
              ))}
            </ul>
            <a 
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-transparent text-cyan-400 font-bold uppercase tracking-widest py-3 px-8 rounded-sm border-2 border-cyan-500 hover:bg-cyan-500 hover:text-gray-900 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-400"
            >
              Explore The Label
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Core64Section;