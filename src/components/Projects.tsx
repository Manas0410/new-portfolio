import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { PROJECTS } from '../data/content';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);

  // Determine an abstract image color based on the domain to give it visual flavor
  const getGradient = (domain: string) => {
    if (domain.includes('Cyber')) return "from-red-500/20 to-orange-500/20";
    if (domain.includes('BFSI') || domain.includes('Continuity')) return "from-blue-500/20 to-teal-500/20";
    if (domain.includes('E-Commerce')) return "from-purple-500/20 to-pink-500/20";
    return "from-indigo-500/20 to-blue-500/20";
  };

  return (
    <section id="projects" className="py-24 relative w-full">
      <div className="container relative z-10 mx-auto px-6">
        
        {/* Header */}
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-display font-bold mb-4"
          >
            Featured <span className="text-gradient">Work</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl"
          >
            A selection of high-impact engineering projects across cyber security, 
            finance, e-commerce, and developer tooling.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-none relative rounded-3xl overflow-hidden glass-panel border border-white/5 hover:border-white/20 transition-all duration-500 magnetic-element h-[400px] flex flex-col justify-end p-8"
            >
              {/* Abstract Background mapped to domain */}
              <div className="absolute inset-0 z-0 overflow-hidden bg-black/20 backdrop-blur-md">
                <div className={`absolute -inset-10 bg-gradient-to-tr ${getGradient(project.domain)} opacity-50 blur-3xl group-hover:scale-110 group-hover:opacity-80 transition-all duration-700 ease-out`} />
                {/* Subtle grid pattern overlay */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LCAyNTUsLCAyNTUsICAwLjA1KSIvPjwvc3ZnPg==')] opacity-30 mask-image-linear-gradient-to-b" />
              </div>

              {/* Content within Card */}
              <div className="relative z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-mono text-accent-blue bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                    {project.domain}
                  </span>
                  {'link' in project && project.link && (
                    <div className="w-10 h-10 rounded-full bg-white/5 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <ExternalLink size={16} className="text-white" />
                    </div>
                  )}
                </div>
                
                <h3 className="text-3xl font-display font-bold text-white mb-2 tracking-tight drop-shadow-lg">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm mb-6 max-w-[80%] drop-shadow-md">
                  {project.short_desc}
                </p>

                <div className="flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {project.tech_stack.slice(0, 3).map(tech => (
                    <span key={tech} className="text-xs text-gray-400 bg-black/40 backdrop-blur-md px-2 py-1 rounded border border-white/5">
                      {tech}
                    </span>
                  ))}
                  {project.tech_stack.length > 3 && (
                    <span className="text-xs text-gray-500 px-2 py-1">+{project.tech_stack.length - 3}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Project Modal details */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-xl cursor-none"
            />
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-4 md:inset-x-0 md:inset-y-[5vh] md:mx-auto md:w-full md:max-w-4xl z-[110] bg-black/40 backdrop-blur-2xl rounded-3xl border border-white/10 overflow-hidden flex flex-col shadow-2xl"
            >
              {/* Modal Header/Hero */}
              <div className="relative h-48 md:h-64 flex-shrink-0 bg-black/20 overflow-hidden">
                <div className={`absolute -inset-20 bg-gradient-to-tr ${getGradient(selectedProject.domain)} opacity-30 blur-3xl`} />
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors z-20 magnetic-element"
                >
                  <X size={20} className="text-white" />
                </button>
                
                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 z-10">
                  <span className="text-accent-blue font-mono text-sm mb-2 block">{selectedProject.domain}</span>
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-white">{selectedProject.title}</h2>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8 overflow-y-auto no-scrollbar relative z-10 flex flex-col md:flex-row gap-8">
                
                {/* Main Desc */}
                <div className="md:w-2/3">
                  <h4 className="text-xl font-bold mb-4 text-white">Overview</h4>
                  <p className="text-gray-400 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>
                
                {/* Meta details */}
                <div className="md:w-1/3 flex flex-col gap-6">
                  <div>
                    <h5 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Role</h5>
                    <p className="text-white font-medium">{selectedProject.role}</p>
                  </div>
                  
                  <div>
                    <h5 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Tech Stack</h5>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech_stack.map(tech => (
                        <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  {'link' in selectedProject && selectedProject.link && (
                    <div className="pt-4 border-t border-white/10 flex gap-4 mt-auto">
                      <a 
                        href={selectedProject.link as string}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-3 px-4 bg-white text-black font-semibold rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors magnetic-element cursor-pointer"
                      >
                        <ExternalLink size={16} /> View Project
                      </a>
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default Projects;
