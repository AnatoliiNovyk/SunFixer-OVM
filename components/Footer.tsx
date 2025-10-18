import React, { useState } from 'react';
import { SOCIAL_LINKS } from '../constants';
import { LoaderIcon, CheckCircleIcon } from './Icons';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    setStatus('loading');
    setMessage('');
    
    // Simulate API call
    setTimeout(() => {
      console.log(`Newsletter subscription for: ${email}`);
      
      try {
        const subscriptions = JSON.parse(localStorage.getItem('newsletter_subscriptions') || '[]');
        if (!subscriptions.includes(email)) {
          subscriptions.push(email);
          localStorage.setItem('newsletter_subscriptions', JSON.stringify(subscriptions));
        }
      } catch (error) {
        console.error("Could not save email to localStorage:", error);
      }

      setStatus('success');
      setMessage('Thank you for subscribing!');
      setEmail('');

      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
    }, 1500);
  };

  const getButtonContent = () => {
    switch (status) {
      case 'loading':
        return <LoaderIcon className="w-5 h-5 animate-spin" />;
      case 'success':
        return <CheckCircleIcon className="w-5 h-5" />;
      default:
        return 'Subscribe';
    }
  };

  return (
    <footer className="bg-gray-900 border-t border-cyan-500/20 pt-16 pb-8">
      <div className="container mx-auto px-6 text-center text-gray-500">
        
        {/* Newsletter Signup */}
        <div className="max-w-md mx-auto mb-12">
            <h3 className="text-xl font-bold font-orbitron mb-2 text-white">Join Our Mailing List</h3>
            <p className="text-gray-400 text-sm mb-4">
                Get the latest news, track releases, and event updates straight to your inbox.
            </p>
            <form onSubmit={handleSubmit} noValidate className="relative">
                <div className="flex flex-col sm:flex-row gap-2 items-center">
                    <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                    <input
                        type="email"
                        id="newsletter-email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your.email@example.com"
                        required
                        disabled={status === 'loading'}
                        aria-required="true"
                        aria-invalid={status === 'error'}
                        aria-describedby="newsletter-status"
                        className="w-full bg-gray-900/70 border border-gray-700 rounded-md py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors disabled:opacity-50"
                    />
                    <button
                        type="submit"
                        disabled={status === 'loading' || status === 'success'}
                        className={`flex-shrink-0 w-full sm:w-auto inline-flex items-center justify-center bg-cyan-500 text-gray-900 font-bold uppercase tracking-widest py-3 px-6 rounded-md border-2 border-cyan-500 transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-400 ${
                            status === 'loading' || status === 'success'
                                ? 'cursor-not-allowed'
                                : 'hover:bg-transparent hover:text-cyan-400 hover:scale-105'
                        }`}
                    >
                        {getButtonContent()}
                    </button>
                </div>
                <div id="newsletter-status" role="status" aria-live="polite" className="mt-2 text-sm h-5">
                    {status === 'success' && <p className="text-green-400">{message}</p>}
                    {status === 'error' && <p className="text-red-400">{message}</p>}
                </div>
            </form>
        </div>

        <div className="flex justify-center items-center space-x-5 mb-4">
            {SOCIAL_LINKS.map((link) => (
                <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    className="text-gray-500 hover:text-cyan-400 transition-all duration-300 p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-400 hover:scale-110 hover:drop-shadow-[0_0_5px_#22d3ee]"
                >
                    <link.icon className="w-6 h-6" />
                </a>
            ))}
        </div>
        <p>&copy; {new Date().getFullYear()} SunFixer & OVM. All Rights Reserved.</p>
        <p className="text-sm mt-2">Sonic Architecture & Digital Warfare.</p>
      </div>
    </footer>
  );
};

export default Footer;