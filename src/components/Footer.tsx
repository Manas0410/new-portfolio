import React from 'react';
import { PERSONAL_INFO } from '../data/content';

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-8 border-t border-white/5 relative z-10 bg-black">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all duration-300">
          <span className="font-display font-semibold text-white">
            {PERSONAL_INFO.name.split(' ')[0]}<span className="text-blue-500">.</span>dev
          </span>
        </div>

        <p className="text-gray-500 text-sm font-medium">
          &copy; {new Date().getFullYear()} All rights reserved. Built with Vite, React & Framer Motion.
        </p>

        <div className="flex items-center gap-4 text-sm font-medium">
          <a href="#" className="text-gray-500 hover:text-white transition-colors cursor-none hover-trigger">Back to top</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
