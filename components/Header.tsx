
import React, { useState, useEffect } from 'react';
import { SOCIAL_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#music', label: 'Music' },
    { href: '#soundcloud', label: 'SoundCloud' },
    { href: '#releases', label: 'Releases' },
    { href: '#label', label: 'Label' },
    { href: '#videos', label: 'Videos' },
    { href: '#events', label: 'Events' },
    { href: '#partners', label: 'Partners' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#contact', label: 'Contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-gray-900/80 backdrop-blur-sm shadow-lg shadow-cyan-500/10' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold font-orbitron tracking-widest text-white transition-colors hover:text-cyan-400 rounded-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-400">
          SF <span className="text-cyan-400">/</span> OVM
        </a>
        <div className="hidden md:flex items-center">
            <nav className="flex space-x-8" aria-label="Main navigation">
            {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="link-underline text-gray-300 hover:text-cyan-400 transition-colors duration-300 uppercase tracking-wider text-sm font-semibold rounded-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900/80 focus:ring-cyan-400">
                {link.label}
                </a>
            ))}
            </nav>
            <div className="ml-6 pl-6 border-l border-gray-700 flex items-center space-x-4">
                {SOCIAL_LINKS.map((link) => (
                    <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.name}
                        title={link.name}
                        className="text-gray-400 hover:text-cyan-400 transition-all duration-300 transform hover:scale-110 hover:drop-shadow-[0_0_5px_#22d3ee] focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded-full"
                    >
                        <link.icon className="w-5 h-5" />
                    </a>
                ))}
            </div>
        </div>

        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-white p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-400"
            aria-controls="mobile-menu"
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div id="mobile-menu" className="md:hidden bg-gray-900/95 backdrop-blur-sm">
          <nav className="flex flex-col items-center space-y-4 pt-6 pb-4">
            {navLinks.map((link) => (
               <a key={link.href} href={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="link-underline text-gray-300 hover:text-cyan-400 transition-colors duration-300 uppercase tracking-wider text-lg rounded-sm focus:outline-none focus:ring-2 focus:ring-cyan-400">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="py-4 border-t border-gray-700/50 flex justify-center items-center space-x-6">
            {SOCIAL_LINKS.map((link) => (
                <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    title={link.name}
                    className="text-gray-400 hover:text-cyan-400 transition-all duration-300 transform hover:scale-110 p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
                >
                    <link.icon className="w-6 h-6" />
                </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
