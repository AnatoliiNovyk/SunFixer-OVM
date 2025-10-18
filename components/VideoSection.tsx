import React, { useState } from 'react';
import { VIDEOS } from '../constants';
import { PlayIcon } from './Icons';

const VideoSection: React.FC = () => {
  const [currentVideo, setCurrentVideo] = useState(VIDEOS[0]);

  return (
    <section id="videos" className="py-20 md:py-32 bg-black/20">
      <div className="container mx-auto px-6">
        <h2 data-reveal="fade" data-parallax data-parallax-speed="0.15" className="text-4xl font-bold text-center mb-16 font-orbitron uppercase text-white">
          Visual <span className="text-cyan-400">Transmissions</span>
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main Video Player */}
          <div data-reveal="left" className="lg:col-span-2">
            <div className="relative" data-parallax data-parallax-speed="0.05">
              <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden border border-cyan-500/20 shadow-2xl shadow-cyan-900/20">
                <iframe
                  key={currentVideo.id} // Key forces re-render
                  src={`https://www.youtube.com/embed/${currentVideo.id}?autoplay=0&rel=0&modestbranding=1`}
                  title={currentVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
            <div className="mt-6">
              <h3 className="text-2xl font-bold font-orbitron text-white">{currentVideo.title}</h3>
              <p className="mt-2 text-gray-400">{currentVideo.description}</p>
            </div>
          </div>
          
          {/* Video Playlist */}
          <div data-reveal="right" className="lg:col-span-1">
            <h4 id="video-playlist-heading" className="text-xl font-bold font-orbitron text-cyan-400 mb-4">Up Next</h4>
            <div className="bg-gray-800/50 backdrop-blur-sm border border-cyan-500/10 rounded-lg max-h-[60vh] lg:max-h-[calc(70vh+40px)] overflow-y-auto p-2">
              <ul aria-labelledby="video-playlist-heading" className="flex flex-col gap-2">
                {VIDEOS.map((video) => (
                  <li key={video.id}>
                    <button
                        aria-current={currentVideo.id === video.id ? 'true' : 'false'}
                        onClick={() => setCurrentVideo(video)}
                        className={`w-full flex items-center gap-3 text-left p-2 rounded-lg group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-400 transition-colors duration-200 ${currentVideo.id === video.id ? 'bg-cyan-500/20' : 'hover:bg-gray-700/50'}`}
                    >
                        <div className="relative flex-shrink-0 w-24 sm:w-32 aspect-video overflow-hidden rounded-md border-2 border-transparent group-hover:border-cyan-500/50 transition-all duration-300">
                            <img 
                                src={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`} 
                                alt={`Thumbnail for ${video.title}`}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                             <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                                <PlayIcon className={`w-8 h-8 text-white/80 transition-all duration-300 group-hover:text-cyan-400 ${currentVideo.id === video.id ? 'text-cyan-400' : 'group-hover:scale-110'}`} />
                            </div>
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <h5 className={`font-semibold text-sm leading-tight transition-colors ${currentVideo.id === video.id ? 'text-cyan-300' : 'text-white group-hover:text-cyan-300'}`}>{video.title}</h5>
                            <p className="text-xs text-gray-400 mt-1 truncate hidden sm:block">{video.description}</p>
                        </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
