import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PERSONAL_INFO } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Apple-style scroll animation logic
  useEffect(() => {
    let ctx = gsap.context(() => {
      // Pin the hero section while scrubbing the animation
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=150%", // Scroll distance for the animation
        pin: true,
        scrub: 1,
        animation: gsap.timeline()
          .to(".hero-title", { 
            scale: 0.8, 
            opacity: 0,
            y: -100,
            ease: "power2.inOut" 
          }, 0)
          .to(".hero-subtitle", { 
            opacity: 0,
            y: -50,
            ease: "power2.inOut" 
          }, 0)
          .to(".abstract-shape", {
            scale: 2.5,
            rotate: 90,
            y: "50vh",
            borderRadius: "0%",
            ease: "power1.inOut"
          }, 0)
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Text reveal animation variants
  const sentence = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        staggerChildren: 0.08,
      },
    },
  };

  const letter: any = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { ease: [0.16, 1, 0.3, 1], duration: 1 },
    },
  };

  return (
    <section 
      ref={containerRef} 
      id="home" 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Dynamic Background Elements / Abstract Shape mapped to scroll */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="abstract-shape w-64 h-64 md:w-96 md:h-96 rounded-full bg-gradient-to-tr from-accent-blue/20 to-accent-purple/20 blur-3xl opacity-60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,var(--primary)_70%)]" />
      </div>

      <div className="container relative z-10 flex flex-col items-center justify-center text-center mt-20">
        
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 glass-panel mb-8 hover-trigger"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span className="text-sm font-medium text-gray-300">Available for new opportunities</span>
        </motion.div>

        {/* Dynamic Name Reveal */}
        <motion.h1 
          className="hero-title text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 tracking-tighter"
          variants={sentence}
          initial="hidden"
          animate="visible"
        >
          {PERSONAL_INFO.name.split('').map((char, index) => (
            <motion.span key={char + "-" + index} variants={letter} className="inline-block">
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Role & Bio */}
        <div className="hero-subtitle max-w-3xl mx-auto flex flex-col items-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-2xl md:text-3xl text-gradient font-semibold mb-6"
          >
            {PERSONAL_INFO.title}
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl"
          >
            I architect and build <span className="text-white font-medium">high-performance web applications</span>. 
            Blending next-gen aesthetics with scalable, AI-assisted engineering principles.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-12 group cursor-none"
          >
            <div className="flex flex-col items-center gap-2 text-gray-500 hover:text-white transition-colors magnetic-element p-4">
              <span className="text-sm font-medium uppercase tracking-widest">Scroll to explore</span>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent group-hover:from-white transition-colors"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
