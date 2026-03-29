import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ThreeDBackground from '../components/ThreeDBackground';

const Home: React.FC = () => {
  // Ensure Lenis scroll doesn't trap if starting midway
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="w-full bg-transparent relative selection:bg-accent-blue/30 selection:text-white">
      {/* Global Spaceship Background */}
      <ThreeDBackground />
      
      {/* Sci-Fi HUD Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 border-[1px] border-white/5 opacity-50 transition-opacity duration-1000">
        <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-accent-blue/40" />
        <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-accent-blue/40" />
        <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-accent-blue/40" />
        <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-accent-blue/40" />
      </div>

      <div className="relative z-10">
        <div id="home" ></div>
        <Hero />
        
        {/* Spacer to allow scrolling past the pinned Hero */}
        {/* <div className="h-[50vh] w-full bg-transparent" /> */}
      
      <Experience />
      
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />
      
      <Skills />
      
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />
      
      <Projects />
      
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />
      
      <Contact />
      
        <Footer />
      </div>
    </main>
  );
};

export default Home;
