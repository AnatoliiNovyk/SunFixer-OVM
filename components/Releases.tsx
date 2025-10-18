import React, { useState, useEffect, useCallback } from 'react';
import { RELEASES } from '../constants';
import { ChevronLeftIcon, ChevronRightIcon, FacebookIcon, TwitterIcon, RedditIcon, WhatsAppIcon } from './Icons';
import type { Release } from '../types';

const Releases: React.FC = () => {
  // Sort releases by year, descending
  const sortedReleases = [...RELEASES].sort((a, b) => b.year - a.year);
  const totalItems = sortedReleases.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [numVisible, setNumVisible] = useState(3);

  const maxIndex = totalItems > numVisible ? totalItems - numVisible : 0;

  const updateVisibleItems = useCallback(() => {
    let newNumVisible = 3; // Default for desktop
    if (window.innerWidth < 768) newNumVisible = 1; // Mobile
    else if (window.innerWidth < 1024) newNumVisible = 2; // Tablet
    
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

  const handleShare = (network: 'facebook' | 'twitter' | 'reddit' | 'whatsapp', release: Release) => {
    const pageUrl = window.location.href.split('#')[0]; // Get base URL without hash
    const releaseUrl = `${pageUrl}#releases`; // Link to the releases section
    const text = `Check out "${release.title}" by SunFixer & OVM!`;
    
    let url = '';
    switch(network) {
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(releaseUrl)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(releaseUrl)}&text=${encodeURIComponent(text)}`;
        break;
      case 'reddit':
          url = `https://www.reddit.com/submit?url=${encodeURIComponent(releaseUrl)}&title=${encodeURIComponent(text)}`;
          break;
      case 'whatsapp':
          url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text + ' ' + releaseUrl)}`;
          break;
    }
  
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer,width=600,height=400');
    }
  };


  const goToPrevious = () => {
    setCurrentIndex(prev => (prev === 0 ? maxIndex : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section id="releases" className="py-20 md:py-32 bg-gray-900/50">
      <div className="container mx-auto px-6">
        <h2 data-reveal="fade" data-parallax data-parallax-speed="0.15" className="text-4xl font-bold text-center mb-16 font-orbitron uppercase text-white">
          Disc<span className="text-cyan-400">ography</span>
        </h2>
        
        <div data-reveal="up" className="relative max-w-7xl mx-auto">
          {totalItems > numVisible && (
            <button
              onClick={goToPrevious}
              className="absolute top-1/2 -left-4 md:-left-8 -translate-y-1/2 z-10 bg-gray-900/70 hover:bg-cyan-500/80 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center text-white transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400"
              aria-label="Previous release"
            >
              <ChevronLeftIcon className="w-6 h-6" />
            </button>
          )}

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(calc(${currentIndex} * -100% / ${numVisible}))` }}
            >
              {sortedReleases.map((release) => (
                <div
                  key={release.id}
                  className="flex-shrink-0"
                  style={{ width: `calc(100% / ${numVisible})` }}
                >
                  <div className="p-2 md:p-4 h-full">
                    <div
                      className="group bg-gray-800/50 backdrop-blur-sm border border-cyan-500/10 rounded-lg overflow-hidden shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 transform hover:-translate-y-2 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-gray-900 focus-within:ring-cyan-400 h-full flex flex-col"
                    >
                      <a
                        href={release.streamUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Listen to ${release.title}`}
                        className="block focus:outline-none"
                      >
                        <div className="relative">
                          <img
                            src={release.coverArtUrl}
                            alt={release.title}
                            loading="lazy"
                            decoding="async"
                            width="500"
                            height="500"
                            className="w-full h-auto object-cover aspect-square transition-all duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm p-5 text-white flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
                            {(release.tracklist && release.tracklist.length > 0) && (
                              <div>
                                <h4 className="text-lg font-bold text-cyan-400 mb-2">Tracklist</h4>
                                <ul className="list-decimal list-inside text-sm space-y-1 text-gray-300 max-h-40 overflow-y-auto">
                                  {release.tracklist.map((track, i) => <li key={i} className="truncate">{track}</li>)}
                                </ul>
                              </div>
                            )}
                            {release.description && (
                              <p className="mt-4 text-xs text-gray-400 italic border-t border-gray-600 pt-3">{release.description}</p>
                            )}
                          </div>
                        </div>
                      </a>
                      <div className="p-5 flex flex-col flex-grow">
                          <a href={release.streamUrl} target="_blank" rel="noopener noreferrer" className="focus:outline-none rounded-sm">
                            <h3 className="text-xl font-bold font-orbitron text-white truncate group-hover:text-cyan-400 transition-colors duration-300">{release.title}</h3>
                            <p className="text-gray-300 mt-1">{release.year} &bull; {release.type}</p>
                          </a>
                          <div className="mt-auto pt-4 border-t border-gray-700/50 flex items-center justify-between">
                              <span className="text-sm font-semibold text-gray-400">Share:</span>
                              <div className="flex items-center gap-1 sm:gap-2">
                                  <button onClick={(e) => { e.preventDefault(); handleShare('facebook', release); }} aria-label={`Share ${release.title} on Facebook`} title="Share on Facebook" className="text-gray-400 hover:text-cyan-400 transition-transform duration-200 hover:scale-110 p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-400"><FacebookIcon className="w-5 h-5" /></button>
                                  <button onClick={(e) => { e.preventDefault(); handleShare('twitter', release); }} aria-label={`Share ${release.title} on Twitter`} title="Share on Twitter" className="text-gray-400 hover:text-cyan-400 transition-transform duration-200 hover:scale-110 p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-400"><TwitterIcon className="w-5 h-5" /></button>
                                  <button onClick={(e) => { e.preventDefault(); handleShare('reddit', release); }} aria-label={`Share ${release.title} on Reddit`} title="Share on Reddit" className="text-gray-400 hover:text-cyan-400 transition-transform duration-200 hover:scale-110 p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-400"><RedditIcon className="w-5 h-5" /></button>
                                  <button onClick={(e) => { e.preventDefault(); handleShare('whatsapp', release); }} aria-label={`Share ${release.title} on WhatsApp`} title="Share on WhatsApp" className="text-gray-400 hover:text-cyan-400 transition-transform duration-200 hover:scale-110 p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-400"><WhatsAppIcon className="w-5 h-5" /></button>
                              </div>
                          </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {totalItems > numVisible && (
            <button
              onClick={goToNext}
              className="absolute top-1/2 -right-4 md:-right-8 -translate-y-1/2 z-10 bg-gray-900/70 hover:bg-cyan-500/80 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center text-white transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400"
              aria-label="Next release"
            >
              <ChevronRightIcon className="w-6 h-6" />
            </button>
          )}
        </div>
        
        {totalItems > numVisible && (
          <div className="flex justify-center items-center gap-3 mt-8" role="tablist" aria-label="Releases carousel navigation">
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

export default Releases;