import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Phone, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO } from '../data/content';

const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  return (
    <section id="contact" className="py-32 relative w-full overflow-hidden flex items-center justify-center min-h-[50vh]">
      <div className="container relative z-10 mx-auto px-6 max-w-4xl text-center flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight">
            Let's build <br />
            <span className="text-gradient">the next big thing</span>.
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-16 leading-relaxed">
            Whether you have a question, an opportunity, or just want to collaborate, feel free to reach out. I'll get back to you as soon as possible!
          </p>
        </motion.div>

        {/* Contact Info container */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24"
        >
          {/* Email */}
          <div className="flex flex-col items-center gap-4 group">
            <a href={`mailto:${PERSONAL_INFO.contact.email}`} className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 hover-trigger magnetic-element">
              <Mail size={32} />
            </a>
            <div className="flex items-center gap-2">
              <a href={`mailto:${PERSONAL_INFO.contact.email}`} className="text-xl font-medium text-gray-300 hover:text-white transition-colors border-b border-transparent hover:border-white/30 pb-1">
                {PERSONAL_INFO.contact.email}
              </a>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(PERSONAL_INFO.contact.email);
                  setCopiedEmail(true);
                  setTimeout(() => setCopiedEmail(false), 2000);
                }}
                className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                title="Copy Email"
              >
                {copiedEmail ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
              </button>
            </div>
          </div>

          {/* Phone */}
          <div className="flex flex-col items-center gap-4 group">
            <a href={`tel:${PERSONAL_INFO.contact.phone.replace(/\s/g, '')}`} className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 hover-trigger magnetic-element cursor-pointer pointer-events-auto">
              <Phone size={32} />
            </a>
            <div className="flex items-center gap-2">
              <a href={`tel:${PERSONAL_INFO.contact.phone.replace(/\s/g, '')}`} className="text-xl font-medium text-gray-300 hover:text-white transition-colors border-b border-transparent hover:border-white/30 pb-1">
                {PERSONAL_INFO.contact.phone}
              </a>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(PERSONAL_INFO.contact.phone);
                  setCopiedPhone(true);
                  setTimeout(() => setCopiedPhone(false), 2000);
                }}
                className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                title="Copy Phone Number"
              >
                {copiedPhone ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Social Links Grid */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, delay: 0.6 }}
           className="flex gap-6 justify-center mt-20"
        >
          <a href={PERSONAL_INFO.contact.github} target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 hover-trigger magnetic-element">
            <Github size={24} />
          </a>
          <a href={PERSONAL_INFO.contact.linkedin} target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#0077b5] hover:border-[#0077b5] hover:text-white transition-all duration-300 hover-trigger magnetic-element">
            <Linkedin size={24} />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
