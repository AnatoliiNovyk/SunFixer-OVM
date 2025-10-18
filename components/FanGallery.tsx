
import React, { useState, useEffect } from 'react';
import { FAN_SUBMISSIONS } from '../constants';
import { CheckCircleIcon } from './Icons';

const FanGallery: React.FC = () => {
  const [isToastVisible, setIsToastVisible] = useState(false);

  const handleSubmissionClick = () => {
    setIsToastVisible(true);
  };

  useEffect(() => {
    if (isToastVisible) {
      const timer = setTimeout(() => {
        setIsToastVisible(false);
      }, 8000); // 8 seconds for readability
      return () => clearTimeout(timer);
    }
  }, [isToastVisible]);

  return (
    <section id="gallery" className="py-20 md:py-32 bg-gray-900/50">
      {/* Toast Notification */}
      <div
        role="alert"
        aria-live="assertive"
        className={`fixed bottom-5 right-5 z-50 max-w-md w-11/12 rounded-lg border border-cyan-500/50 bg-gradient-to-bl from-gray-900 via-gray-900/90 to-cyan-900/30 p-4 shadow-2xl shadow-cyan-500/20 backdrop-blur-md transition-all duration-500 ease-in-out ${
          isToastVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-start gap-4">
          <CheckCircleIcon className="h-6 w-6 flex-shrink-0 text-cyan-400 mt-0.5" />
          <div className="flex-1">
            <p className="font-bold font-orbitron text-white">Thank you for your interest!</p>
            <p className="mt-1 text-sm text-gray-300">
              Submissions are currently handled via email. Please send your artwork to{' '}
              <a href="mailto:contact@sunfixer-ovm.com" className="font-semibold text-cyan-400 hover:underline rounded-sm focus:outline-none focus:ring-2 focus:ring-cyan-400">contact@sunfixer-ovm.com</a>
              {' '}for a chance to be featured. Our team reviews all submissions manually.
            </p>
          </div>
          <button 
            onClick={() => setIsToastVisible(false)} 
            className="text-gray-400 hover:text-white transition-colors rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            aria-label="Dismiss notification"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center">
            <h2 data-reveal="fade" data-parallax data-parallax-speed="0.15" className="text-4xl font-bold mb-4 font-orbitron uppercase text-white">
            Fan <span className="text-cyan-400">Gallery</span>
            </h2>
            <p data-reveal="up" data-reveal-delay="0.1" className="max-w-3xl mx-auto text-gray-400 mb-8">
                A showcase of the incredible creativity from our community. Want to be featured? Submit your art!
            </p>
            <button
                onClick={handleSubmissionClick}
                data-reveal="up" 
                data-reveal-delay="0.2"
                className="mb-12 md:mb-16 inline-block bg-cyan-500 text-gray-900 font-bold uppercase tracking-widest py-3 px-8 rounded-sm border-2 border-cyan-500 hover:bg-transparent hover:text-cyan-400 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-400"
            >
                Submit Your Art
            </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {FAN_SUBMISSIONS.map((submission, index) => (
            <div 
              key={submission.id}
              data-reveal="up"
              data-reveal-delay={index * 0.05}
              className="group block bg-gray-800/50 backdrop-blur-sm border border-cyan-500/10 rounded-lg overflow-hidden shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 transform hover:-translate-y-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-400"
              tabIndex={0}
            >
              <div className="relative">
                <img 
                  src={submission.imageUrl} 
                  alt={submission.caption}
                  loading="lazy"
                  decoding="async"
                  width="500"
                  height="500"
                  className="w-full h-auto object-cover aspect-square transition-transform duration-300 group-hover:scale-105"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-cyan-400 truncate">{submission.username}</h3>
                <p className="text-gray-300 text-sm mt-1 min-h-[40px] line-clamp-2">{submission.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FanGallery;