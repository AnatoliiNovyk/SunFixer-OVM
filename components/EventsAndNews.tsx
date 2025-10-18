import React from 'react';
import { EVENTS, NEWS_ARTICLES } from '../constants';
import { CalendarIcon, NewspaperIcon } from './Icons';

const EventsAndNews: React.FC = () => {
  return (
    <section id="events" className="py-20 md:py-32 bg-gray-900/50">
      <div className="container mx-auto px-6">
        <h2 data-reveal="fade" data-parallax data-parallax-speed="0.15" className="text-4xl font-bold text-center mb-16 font-orbitron uppercase text-white">
          LATEST EVENTS & <span className="text-cyan-400">FRESH NEWS</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {/* Events Column */}
          <div data-reveal="left">
            <h3 className="text-3xl font-bold font-orbitron mb-8 text-cyan-400 border-b-2 border-cyan-500/30 pb-2">
              LATEST EVENTS
            </h3>
            <div className="space-y-8">
              {EVENTS.map((event) => (
                <div key={event.id} className="flex items-start gap-4 group">
                  <div className="mt-1 flex-shrink-0 w-12 h-12 bg-gray-800/60 border border-cyan-500/20 rounded-lg flex items-center justify-center">
                    <CalendarIcon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-300">{event.date}</p>
                    <h4 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">{event.title}</h4>
                    <p className="text-md text-cyan-500 font-semibold">{event.location}</p>
                    <p className="mt-2 text-gray-300 text-sm leading-relaxed">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* News Column */}
          <div data-reveal="right">
            <h3 className="text-3xl font-bold font-orbitron mb-8 text-cyan-400 border-b-2 border-cyan-500/30 pb-2">
              FRESH NEWS
            </h3>
            <div className="space-y-8">
              {NEWS_ARTICLES.map((article) => (
                <div key={article.id} className="flex items-start gap-4 group">
                  <div className="mt-1 flex-shrink-0 w-12 h-12 bg-gray-800/60 border border-cyan-500/20 rounded-lg flex items-center justify-center">
                      <NewspaperIcon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-300">{article.date}</p>
                    <h4 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">{article.title}</h4>
                    <p className="mt-2 text-gray-300 text-sm leading-relaxed">{article.snippet}</p>
                    <a href={article.url} target="_blank" rel="noopener noreferrer" className="link-underline text-sm font-semibold text-cyan-500 hover:text-cyan-300 transition-colors duration-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-400">
                      Read More &rarr;
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsAndNews;