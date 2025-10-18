import React from 'react';
import { SOUNDCLOUD_EMBEDS } from '../constants';

const SoundCloudSection: React.FC = () => {
  return (
    <section id="soundcloud" className="py-20 md:py-32 bg-gray-900/50">
      <div className="container mx-auto px-6">
        <h2 data-reveal="fade" data-parallax data-parallax-speed="0.15" className="text-4xl font-bold text-center mb-16 font-orbitron uppercase text-white">
          SoundCloud <span className="text-cyan-400">Showcase</span>
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {SOUNDCLOUD_EMBEDS.map((embed, index) => (
            <div key={embed.id} data-reveal={index === 0 ? "left" : "right"} className="bg-gray-800/50 backdrop-blur-sm border border-cyan-500/20 shadow-xl shadow-cyan-900/10 rounded-lg overflow-hidden">
              <iframe
                width="100%"
                height="300"
                scrolling="no"
                frameBorder="no"
                allow="autoplay"
                src={embed.embedUrl}
                title={embed.title}
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SoundCloudSection;