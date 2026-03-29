import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  // Ensure Lenis scroll doesn't trap if starting midway
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="w-full bg-primary relative selection:bg-accent-blue/30 selection:text-white">
      <div  id="home" ></div>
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
    </main>
  );
};

export default Home;
