import React, { useState } from 'react';
import { ARTISTS } from '../constants';
import Modal from './Modal';
import type { Artist } from '../types';

const About: React.FC = () => {
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);

  const openModal = (artist: Artist) => {
    setSelectedArtist(artist);
  };

  const closeModal = () => {
    setSelectedArtist(null);
  };

  return (
    <>
      <section id="about" className="py-20 md:py-32 bg-gray-900/50">
        <div className="container mx-auto px-6">
          <h2 data-reveal="fade" data-parallax data-parallax-speed="0.15" className="text-4xl font-bold text-center mb-16 font-orbitron uppercase text-white">
            The <span className="text-cyan-400">Artists</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
            {ARTISTS.map((artist, index) => (
              <div 
                key={artist.name} 
                data-reveal={index === 0 ? "left" : "right"}
                className="flex flex-col items-center text-center md:flex-row md:text-left md:items-start gap-8"
              >
                <div className="flex-shrink-0" data-parallax data-parallax-speed="0.1">
                    <button 
                      onClick={() => openModal(artist)}
                      className="rounded-full focus:outline-none focus:ring-4 focus:ring-offset-4 focus:ring-offset-gray-900/50 focus:ring-cyan-500 transition-shadow"
                      aria-label={`View details for ${artist.name}`}
                    >
                    <img 
                      src={artist.imageUrl} 
                      alt={artist.name} 
                      className="w-36 h-36 sm:w-48 sm:h-48 rounded-full object-cover border-4 border-cyan-500/50 shadow-lg shadow-cyan-500/10 cursor-pointer transition-transform hover:scale-105"
                    />
                  </button>
                </div>
                <div>
                  <h3 className="text-3xl font-bold font-orbitron text-cyan-400">
                    <button 
                        onClick={() => openModal(artist)}
                        className="text-left hover:underline focus:outline-none focus:underline rounded-sm"
                        aria-label={`View details for ${artist.name}`}
                    >
                        {artist.name}
                    </button>
                  </h3>
                  <p className="mt-4 text-gray-400 leading-relaxed">{artist.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedArtist && (
        <Modal 
          isOpen={!!selectedArtist} 
          onClose={closeModal} 
          title={selectedArtist.name}
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <img 
              src={selectedArtist.imageUrl} 
              alt={selectedArtist.name}
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-4 border-cyan-500/50 flex-shrink-0"
            />
            <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{selectedArtist.bio}</p>
          </div>
        </Modal>
      )}
    </>
  );
};

export default About;
