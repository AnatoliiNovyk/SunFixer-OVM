
import React, { useState, useEffect, useCallback } from 'react';
import { PARTNERS } from '../constants';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

const PartnersSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [numVisible, setNumVisible] = useState(4);
  
  const totalItems = PARTNERS.length;
  // The maximum index the slider can go to while keeping the last item in view
  const maxIndex = totalItems > numVisible ? totalItems - numVisible : 0;

  // Recalculate number of visible items and adjust index on window resize
  const updateVisibleItems = useCallback(() => {
    let newNumVisible = 4;
    if (window.innerWidth < 768) newNumVisible = 1;
    else if (window.innerWidth < 1024) newNumVisible = 2;
    else if (window.innerWidth < 1280) newNumVisible = 3;
    
    setNumVisible(newNumVisible);
    
    const newMaxIndex = totalItems > newNumVisible ? totalItems - newNumVisible : 0;
    // Ensure current index is not out of bounds after resize
    setCurrentIndex(current => Math.min(current, newMaxIndex));
  }, [totalItems]);
  
  useEffect(() => {
    window.addEventListener('resize', updateVisibleItems);
    updateVisibleItems(); // Initial call to set state on mount
    return () => window.removeEventListener('resize', updateVisibleItems);
  }, [updateVisibleItems]);

  const goToPrevious = () => {
    setCurrentIndex(prev => (prev === 0 ? maxIndex : prev - 1));
  };
  
  const goToNext = () => {
    // Loop back to the start if at the end
    setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section id="partners" className="py-20 md:py-32 bg-black/20" aria-labelledby="partners-heading">
      <div className="container mx-auto px-6">
        <h2 id="partners-heading" data-reveal="fade" data-parallax data-parallax-speed="0.15" className="text-4xl font-bold text-center mb-16 font-orbitron uppercase text-white">
          PARTNERS <span className="text-cyan-400/50 mx-2">|</span> SPONSORS <span className="text-cyan-400/50 mx-2">|</span> <span className="text-cyan-400">FRIENDS</span>
        </h2>
        
        <div data-reveal="up" className="relative max-w-6xl mx-auto">
          {maxIndex > 0 && (
            <button 
              onClick={goToPrevious}
              className="absolute top-1/2 left-2 -translate-y-1/2 md:left-0 md:-translate-x-4 bg-gray-900/70 hover:bg-cyan-500/80 backdrop-blur-sm rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-white transition-all z-10 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              aria-label="Previous partner"
            >
              <ChevronLeftIcon className="w-6 h-6"/>
            </button>
          )}

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              // The core logic for moving the slider
              style={{ transform: `translateX(calc(${currentIndex} * -100% / ${numVisible}))` }}
            >
              {PARTNERS.map((partner) => (
                <div key={partner.id} className="flex-shrink-0" style={{ width: `calc(100% / ${numVisible})` }}>
                  <div className="p-2 md:p-3 h-full">
                    <a href={partner.websiteUrl} target="_blank" rel="noopener noreferrer" className="block w-full h-full rounded-2xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-400">
                      <div 
                        className="group aspect-square bg-black rounded-2xl border-4 flex flex-col items-center justify-center text-center p-6 transition-all duration-300 hover:scale-105 animate-subtle-float hover:animate-none h-full"
                        style={{ borderColor: partner.color, boxShadow: `0 0 20px -5px ${partner.color}` }}
                      >
                        <img
                          src={partner.logoUrl}
                          alt={`${partner.name} Logo`}
                          className="w-2/3 h-2/3 object-contain text-white transition-all duration-300 group-hover:scale-110"
                          style={{ filter: `drop-shadow(0 0 10px ${partner.color}66)` }}
                        />
                        <span className="mt-4 text-sm md:text-base text-gray-300 font-semibold transition-all duration-300 group-hover:text-white opacity-80 group-hover:opacity-100">
                          {partner.name}
                        </span>
                      </div>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {maxIndex > 0 && (
            <button 
              onClick={goToNext}
              className="absolute top-1/2 right-2 -translate-y-1/2 md:right-0 md:translate-x-4 bg-gray-900/70 hover:bg-cyan-500/80 backdrop-blur-sm rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-white transition-all z-10 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              aria-label="Next partner"
            >
              <ChevronRightIcon className="w-6 h-6"/>
            </button>
          )}
        </div>
        
        {maxIndex > 0 && (
          <div className="flex justify-center items-center gap-3 mt-8" role="tablist" aria-label="Partner carousel navigation">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button 
                key={index} 
                role="tab"
                aria-selected={currentIndex === index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-400 ${currentIndex === index ? 'bg-cyan-400 scale-125' : 'bg-gray-600 hover:bg-gray-400'}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PartnersSection;