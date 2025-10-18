

import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import MusicPlayer from './components/MusicPlayer';
import SoundCloudSection from './components/SoundCloudSection';
import Releases from './components/Releases';
import Core64Section from './components/Core64Section';
import VideoSection from './components/VideoSection';
import EventsAndNews from './components/EventsAndNews';
import PartnersSection from './components/PartnersSection';
import FanGallery from './components/FanGallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';
import BackToTopButton from './components/BackToTopButton';
import type { Track } from './types';

// Helper function to update or create a meta tag
const updateMetaTag = (attribute: 'name' | 'property', value: string, content: string) => {
  const selector = `meta[${attribute}='${value}']`;
  let element = document.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

const App: React.FC = () => {
  const [nowPlayingTrack, setNowPlayingTrack] = useState<Track | null>(null);

  useEffect(() => {
    const defaultTitle = "SunFixer & OVM | Neurofunk & D&B Producers";
    const defaultDescription = "The official website for Drum & Bass, Neurofunk, and Breakbeat music producers SunFixer and OVM. Explore their latest tracks, releases, and connect.";
    const defaultImage = "https://picsum.photos/seed/social-preview/1200/630"; // Must match index.html

    if (nowPlayingTrack) {
        document.title = `Playing: ${nowPlayingTrack.title} by ${nowPlayingTrack.artist} | SunFixer & OVM`;

        updateMetaTag('property', 'og:title', `${nowPlayingTrack.title} by ${nowPlayingTrack.artist}`);
        updateMetaTag('property', 'og:description', `Listen to ${nowPlayingTrack.title}, a track by ${nowPlayingTrack.artist} from the official SunFixer & OVM website.`);
        updateMetaTag('property', 'og:image', nowPlayingTrack.coverArtUrl.replace('/100/100', '/1200/630'));
        updateMetaTag('property', 'og:type', 'music.song');
        
        updateMetaTag('name', 'twitter:title', `${nowPlayingTrack.title} by ${nowPlayingTrack.artist}`);
        updateMetaTag('name', 'twitter:description', `Listen to ${nowPlayingTrack.title}, a track by ${nowPlayingTrack.artist} from the official SunFixer & OVM website.`);
        updateMetaTag('name', 'twitter:image', nowPlayingTrack.coverArtUrl.replace('/100/100', '/1200/630'));
    } else {
        // Revert to defaults on initial load or if functionality is added to stop playback
        document.title = defaultTitle;

        updateMetaTag('property', 'og:title', defaultTitle);
        updateMetaTag('property', 'og:description', defaultDescription);
        updateMetaTag('property', 'og:image', defaultImage);
        updateMetaTag('property', 'og:type', 'website');

        updateMetaTag('name', 'twitter:title', defaultTitle);
        updateMetaTag('name', 'twitter:description', defaultDescription);
        updateMetaTag('name', 'twitter:image', defaultImage);
    }
}, [nowPlayingTrack]);

  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (revealElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = (entry.target as HTMLElement).dataset.revealDelay;
            if (delay) {
              // FIX: Cast entry.target to HTMLElement to access the 'style' property.
              (entry.target as HTMLElement).style.transitionDelay = `${delay}s`;
            }
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    revealElements.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      revealElements.forEach((el) => {
        observer.unobserve(el);
      });
    };
  }, []);

  useEffect(() => {
    const parallaxElements = document.querySelectorAll<HTMLElement>('[data-parallax]');
    if (parallaxElements.length === 0) return;

    const handleScroll = () => {
        parallaxElements.forEach(el => {
            const speed = parseFloat(el.dataset.parallaxSpeed || '0.2');
            const rect = el.getBoundingClientRect();
            
            if (rect.top < window.innerHeight && rect.bottom > 0) {
              const y = (rect.top - window.innerHeight / 2) * speed * -1;
              el.style.transform = `translateY(${y}px)`;
            }
        });
    };

    let ticking = false;
    const onScroll = () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll(); // Initial call to position elements correctly on load
    return () => window.removeEventListener('scroll', onScroll);
}, []);

  return (
    <div className="bg-transparent text-gray-200 min-h-screen font-sans relative overflow-x-hidden">
      <AnimatedBackground />
      <div 
        className="fixed top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-radial from-transparent via-transparent to-black z-10 pointer-events-none"
      ></div>

      <div className="relative z-20">
        <Header />
        <main id="main-content">
          <Hero />
          <About />
          <MusicPlayer onTrackChange={setNowPlayingTrack} />
          <SoundCloudSection />
          <Releases />
          <Core64Section />
          <VideoSection />
          <EventsAndNews />
          <PartnersSection />
          <FanGallery />
          <Contact />
        </main>
        <Footer />
        <BackToTopButton />
      </div>
    </div>
  );
};

export default App;