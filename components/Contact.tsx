import React, { useState } from 'react';
import { SOCIAL_LINKS } from '../constants';
import { LoaderIcon } from './Icons';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setStatusMessage('Please fill all required fields.');
      setTimeout(() => {
        setStatus('idle');
        setStatusMessage('');
      }, 3000);
      return;
    }

    setStatus('sending');
    setStatusMessage('Sending your message...');
    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setStatus('success');
      setStatusMessage('Your message has been sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => {
        setStatus('idle');
        setStatusMessage('');
      }, 5000);
    }, 2000);
  };
  
  const getButtonContent = () => {
    switch (status) {
      case 'sending':
        return (
          <>
            <LoaderIcon className="w-5 h-5 mr-3 animate-spin" />
            Sending...
          </>
        );
      case 'success':
        return 'Message Sent!';
      case 'error':
        return 'Submission Failed';
      default:
        return 'Send Message';
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-black/20">
      <div className="container mx-auto px-6 text-center">
        <h2 data-reveal="fade" data-parallax data-parallax-speed="0.15" className="text-4xl font-bold mb-4 font-orbitron uppercase text-white">
          Connect & <span className="text-cyan-400">Collaborate</span>
        </h2>
        <p data-reveal="up" data-reveal-delay="0.1" className="max-w-3xl mx-auto text-gray-400 mb-12">
          For bookings, remixes, collaborations, or any other inquiries, please use the form below or follow us on social media.
        </p>
        
        <div className="sr-only" role="status" aria-live="polite">
          {statusMessage}
        </div>

        <div data-reveal="scale" className="max-w-2xl mx-auto bg-gray-800/50 backdrop-blur-sm border border-cyan-500/20 shadow-2xl shadow-cyan-900/20 rounded-lg p-8 text-left">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">Name <span className="text-cyan-400">*</span></label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  className="w-full bg-gray-900/70 border border-gray-700 rounded-md py-2 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">Email <span className="text-cyan-400">*</span></label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  className="w-full bg-gray-900/70 border border-gray-700 rounded-md py-2 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="subject" className="block text-sm font-semibold text-gray-300 mb-2">Subject</label>
              <input 
                type="text" 
                id="subject" 
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full bg-gray-900/70 border border-gray-700 rounded-md py-2 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors"
                placeholder="Booking Inquiry"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">Message <span className="text-cyan-400">*</span></label>
              <textarea 
                id="message" 
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                aria-required="true"
                rows={5}
                className="w-full bg-gray-900/70 border border-gray-700 rounded-md py-2 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors resize-none"
                placeholder="Your message here..."
              ></textarea>
            </div>
            <div className="text-center">
              <button 
                type="submit"
                disabled={status === 'sending'}
                className={`w-full md:w-auto inline-flex items-center justify-center bg-cyan-500 text-gray-900 font-bold uppercase tracking-widest py-3 px-8 rounded-sm border-2 transition-all duration-300 transform disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 ${
                  status === 'success' ? 'bg-green-500 border-green-500 focus:ring-green-400' : 
                  status === 'error' ? 'bg-red-500 border-red-500 focus:ring-red-400' : 
                  'border-cyan-500 hover:bg-transparent hover:text-cyan-400 hover:scale-105 focus:ring-cyan-400'
                }`}
              >
                {getButtonContent()}
              </button>
            </div>
          </form>
        </div>

        <div data-reveal="up" data-reveal-delay="0.2" className="mt-16">
          <div className="flex justify-center items-center space-x-6 mb-8">
              {SOCIAL_LINKS.map((link) => (
                  <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.name}
                      className="text-gray-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-400 hover:drop-shadow-[0_0_5px_#22d3ee]"
                  >
                      <link.icon className="w-8 h-8" />
                  </a>
              ))}
          </div>

          <div>
              <a 
                  href="mailto:contact@sunfixer-ovm.com"
                  className="text-xl text-cyan-400 border-b-2 border-cyan-400/50 hover:border-cyan-400 transition-colors duration-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-400"
              >
                  contact@sunfixer-ovm.com
              </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;