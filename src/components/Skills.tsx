import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../data/content';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative w-full overflow-hidden">
      <div className="container relative z-10 mx-auto px-6">
        
        {/* Header */}
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-display font-bold mb-4"
          >
            Technical <span className="text-gradient">Arsenal</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "100px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(SKILLS).map(([key, category], index) => {
            const Icon = category.icon;
            
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-white/20 transition-all duration-300 group magnetic-element aspect-square flex flex-col"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:bg-white/10 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500">
                  <Icon size={28} className="text-gray-300 group-hover:text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-6 tracking-wide">
                  {category.category}
                </h3>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {category.items.map((skill, i) => (
                    <motion.span 
                      key={i}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-3 py-1.5 bg-white/5 text-gray-400 text-sm rounded-full border border-white/5 hover:bg-white/10 hover:text-white transition-colors cursor-none"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>

      {/* Decorative Text Marquee Background */}
      <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 pointer-events-none overflow-hidden opacity-[0.02] z-0 flex select-none">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap"
        >
          {Array(4).fill("REACT NODEJS MONGODB TYPESCRIPT ").map((text, i) => (
            <span key={i} className="text-[15rem] font-display font-black leading-none mx-8">
              {text}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
