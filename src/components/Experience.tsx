import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EXPERIENCE } from '../data/content';
import { Briefcase } from 'lucide-react';

const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Progress bar logic linked to scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const progressBarHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} id="experience" className="py-24 relative w-full">
      <div className="container relative z-10 mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            Professional <span className="text-gradient">Journey</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Over 4 years of architecting scalable solutions, mentoring teams, and 
            driving project delivery in high-stakes environments.
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2">
            <motion.div 
              style={{ height: progressBarHeight }}
              className="w-full bg-gradient-to-b from-blue-500 to-purple-500 origin-top shadow-[0_0_15px_rgba(59,130,246,0.5)]"
            />
          </div>

          {/* Timeline Items */}
          <div className="space-y-24">
            {EXPERIENCE.map((exp, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div key={exp.id} className="relative flex flex-col md:flex-row items-center justify-between w-full">
                  
                  {/* Timeline Node */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/20 -translate-x-1/2 flex items-center justify-center z-10 glass-panel">
                    <Briefcase size={14} className="text-gray-400" />
                  </div>

                  {/* Content Container (Left/Right alternating on desktop) */}
                  <div className={`w-full md:w-1/2 flex ${isEven ? 'md:justify-end md:pr-12' : 'md:justify-start md:pl-12 ml-auto'}`}>
                    <motion.div 
                      initial={{ opacity: 0, x: isEven ? -50 : 50, y: 30 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, margin: "-150px" }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="w-full pl-12 md:pl-0"
                    >
                      <div className="glass-panel p-8 rounded-2xl hover:border-white/20 transition-colors duration-300 relative group overflow-hidden">
                      {/* Subtle hover background effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                      
                      <div className={`flex flex-col gap-1 mb-4 ${isEven ? 'md:items-end' : 'md:items-start'}`}>
                        <span className="text-accent-blue font-mono text-sm tracking-wider font-semibold">
                          {exp.period}
                        </span>
                        <h3 className="text-2xl font-bold text-white mt-1">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 text-gray-400 text-sm mt-1">
                          <span className="font-semibold text-gray-300">{exp.company}</span>
                          <span>•</span>
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      <ul className={`space-y-3 mt-6 text-gray-400 leading-relaxed text-sm ${isEven ? 'md:list-none' : 'list-none'}`}>
                        {exp.responsibilities.map((task, i) => (
                          <li key={i} className="flex gap-3 text-left">
                            <span className="text-accent-purple mt-1 flex-shrink-0">▹</span>
                            <span className="group-hover:text-gray-300 transition-colors duration-300">{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
