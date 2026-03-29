import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowRight, Github, Linkedin, MessageSquare } from 'lucide-react';
import { PERSONAL_INFO } from '../data/content';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Focus tracking for specialized border animations
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative w-full overflow-hidden">
      <div className="container relative z-10 mx-auto px-6 max-w-6xl">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Text & Socials */}
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight">
                Let's build <br />
                <span className="text-gradient">the next big thing</span>.
              </h2>
              <p className="text-gray-400 text-lg md:text-xl max-w-md mb-12 leading-relaxed">
                Whether you have a question, an opportunity, or just want to say hi, I'll try my best to get back to you!
              </p>
            </motion.div>

            {/* Social Links Grid */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col gap-6"
            >
              <a href={PERSONAL_INFO.contact.email} className="flex items-center gap-4 group hover-trigger magnetic-element w-max">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Mail size={20} />
                </div>
                <span className="text-xl font-medium text-gray-300 group-hover:text-white transition-colors border-b border-transparent group-hover:border-white/30 pb-1">
                  {PERSONAL_INFO.contact.email}
                </span>
              </a>

              <div className="flex gap-4 mt-4">
                <a href={PERSONAL_INFO.contact.github} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 hover-trigger magnetic-element">
                  <Github size={20} />
                </a>
                <a href={PERSONAL_INFO.contact.linkedin} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#0077b5] hover:border-[#0077b5] hover:text-white transition-all duration-300 hover-trigger magnetic-element">
                  <Linkedin size={20} />
                </a>

              </div>
            </motion.div>
          </div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center lg:justify-end"
          >
            <form 
              onSubmit={handleSubmit}
              className="w-full max-w-md glass-panel p-8 rounded-3xl border border-white/10 relative overflow-hidden"
            >
              {/* Specialized animated edge border for visual flair */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-50" />

              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <MessageSquare className="text-accent-blue" /> Send a Message
              </h3>

              <div className="space-y-6">
                <div className="relative">
                  <input 
                    type="text" 
                    id="name"
                    required
                    maxLength={50}
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    onFocus={() => setFocusedInput('name')}
                    onBlur={() => setFocusedInput(null)}
                    className="w-full bg-black/20 border-b-2 border-white/10 px-4 py-3 text-white placeholder-transparent focus:outline-none peer cursor-none"
                    placeholder="Name"
                  />
                  <label 
                    htmlFor="name" 
                    className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      formState.name || focusedInput === 'name' 
                      ? '-top-3 text-xs text-accent-blue font-semibold' 
                      : 'top-3 text-gray-500 text-sm'
                    }`}
                  >
                    Your Name
                  </label>
                  <div className={`absolute bottom-0 left-0 h-0.5 bg-accent-blue transition-all duration-500 ${focusedInput === 'name' ? 'w-full' : 'w-0'}`} />
                </div>

                <div className="relative">
                  <input 
                    type="email" 
                    id="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    onFocus={() => setFocusedInput('email')}
                    onBlur={() => setFocusedInput(null)}
                    className="w-full bg-black/20 border-b-2 border-white/10 px-4 py-3 text-white placeholder-transparent focus:outline-none peer cursor-none"
                    placeholder="Email"
                  />
                  <label 
                    htmlFor="email" 
                    className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      formState.email || focusedInput === 'email' 
                      ? '-top-3 text-xs text-accent-purple font-semibold' 
                      : 'top-3 text-gray-500 text-sm'
                    }`}
                  >
                    Email Address
                  </label>
                  <div className={`absolute bottom-0 left-0 h-0.5 bg-accent-purple transition-all duration-500 ${focusedInput === 'email' ? 'w-full' : 'w-0'}`} />
                </div>

                <div className="relative">
                  <textarea 
                    id="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    onFocus={() => setFocusedInput('message')}
                    onBlur={() => setFocusedInput(null)}
                    className="w-full bg-black/20 border-b-2 border-white/10 px-4 py-3 text-white placeholder-transparent focus:outline-none peer resize-none cursor-none"
                    placeholder="Message"
                  />
                  <label 
                    htmlFor="message" 
                    className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      formState.message || focusedInput === 'message' 
                      ? '-top-3 text-xs text-white font-semibold' 
                      : 'top-3 text-gray-500 text-sm'
                    }`}
                  >
                    Message
                  </label>
                  <div className={`absolute bottom-0 left-0 h-0.5 bg-white transition-all duration-500 ${focusedInput === 'message' ? 'w-full' : 'w-0'}`} />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || isSuccess}
                  className="w-full py-4 rounded-xl bg-white text-black font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed magnetic-element mt-4"
                >
                  {isSubmitting ? 'Sending...' : isSuccess ? 'Message Sent!' : (
                    <>Send Request <ArrowRight size={18} /></>
                  )}
                </button>
              </div>

              {/* Success Overlay Animation */}
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center z-20"
                  >
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                      className="w-16 h-16 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mb-4"
                    >
                      <MessageSquare size={32} />
                    </motion.div>
                    <h4 className="text-xl font-bold text-white mb-2">Message Sent</h4>
                    <p className="text-gray-400 text-sm text-center px-4">Thanks for reaching out! I'll be in touch soon.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
