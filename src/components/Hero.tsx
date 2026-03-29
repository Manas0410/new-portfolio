import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download, BrainCircuit } from 'lucide-react';
import { PERSONAL_INFO } from '../data/content';
import resumePdf from '../assets/ms_fa.pdf';

gsap.registerPlugin(ScrollTrigger);

const NeuralNetworkBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let particles: { x: number; y: number; vx: number; vy: number }[] = [];
    const particleCount = Math.min(Math.floor((width * height) / 10000), 100);
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
      });
    }

    let animationFrameId: number;
    let mouse = { x: -1000, y: -1000 };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('mousemove', onMouseMove);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(120, 160, 255, 0.5)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          let p2 = particles[j];
          let dx = p.x - p2.x;
          let dy = p.y - p2.y;
          let dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(120, 160, 255, ${0.15 - dist / 1000})`;
            ctx.stroke();
          }
        }

        // Mouse connection
        let dx = p.x - mouse.x;
        let dy = p.y - mouse.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0, 255, 200, ${0.4 - dist / 500})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.lineWidth = 1;
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-40 mix-blend-screen transition-opacity duration-1000" />;
};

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
          .to("canvas", {
            opacity: 0,
            ease: "power2.inOut"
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
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Dynamic Background Elements / Abstract Shape mapped to scroll */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <NeuralNetworkBackground />
        <div className="abstract-shape w-64 h-64 md:w-96 md:h-96 rounded-full bg-gradient-to-tr from-accent-blue/20 to-accent-purple/20 blur-3xl opacity-60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,var(--primary)_70%)]" />
      </div>

      <div className="container relative z-10 flex flex-col items-center justify-center text-center mt-20 pointer-events-none">
        
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 glass-panel mb-8 pointer-events-auto"
        >
          <BrainCircuit size={16} className="text-accent-blue" />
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
            className="text-2xl md:text-3xl text-gradient font-semibold mb-6 flex items-center gap-3 justify-center text-center flex-wrap"
          >
            {PERSONAL_INFO.title}
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl text-balance pointer-events-auto"
          >
            <span className="text-white font-medium">Full Stack Engineer</span> with 5+ years of experience building scalable web applications using React, TypeScript, Node.js, and Django. Recently focused on <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ffcc] to-[#3366ff] font-bold">AI-driven solutions</span>, including <span className="text-white font-medium">RAG systems</span>, <span className="text-white font-medium">LLM integrations</span>, and <span className="text-white font-medium">vector databases</span>. Experienced in end-to-end system design, performance optimization, and delivering high-impact products across BFSI, cybersecurity, and e-commerce domains.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="mt-8 mb-4 flex justify-center w-full pointer-events-auto"
          >
            <a 
              href={resumePdf} 
              download="Manas_Srivastava_Resume.pdf"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-semibold uppercase tracking-wider text-sm hover:scale-105 transition-transform shadow-[0_0_20px_rgba(0,255,204,0.3)] hover:shadow-[0_0_30px_rgba(0,255,204,0.6)]"
            >
              <Download size={18} />
              Download Resume
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-8 group cursor-none pointer-events-auto"
          >
            <div className="flex flex-col items-center gap-2 text-gray-500 hover:text-white transition-colors p-4">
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
