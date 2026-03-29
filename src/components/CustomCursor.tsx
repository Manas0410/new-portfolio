import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const rotation = useMotionValue(0);
  
  // Spring config for smooth trailing and rotation
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  const smoothRotation = useSpring(rotation, { damping: 20, stiffness: 200, mass: 0.2 });

  const lastX = useRef(0);
  const lastY = useRef(0);

  const [isHovered, setIsHovered] = React.useState(false);
  const [hoverType, setHoverType] = React.useState<'link' | 'text' | 'magnetic' | ''>('');

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      // Setup position (centered on 32x32)
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);

      // Setup rotation based on directional movement
      const dx = e.clientX - lastX.current;
      const dy = e.clientY - lastY.current;
      
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      // Only update rotation if we moved a minimum distance to prevent jitter
      if (distance > 2) {
        // Add 90 because the SVG naturally points UP (which is -90deg in atan2)
        const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
        
        // Prevent 360 spin wraparound
        let deltaAngle = angle - (rotation.get() % 360);
        if (deltaAngle > 180) deltaAngle -= 360;
        if (deltaAngle < -180) deltaAngle += 360;
        
        rotation.set(rotation.get() + deltaAngle);
        
        lastX.current = e.clientX;
        lastY.current = e.clientY;
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Link or Button hover
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('hover-trigger')
      ) {
        setIsHovered(true);
        setHoverType('link');
      } 
      // Magnetic element hover
      else if (target.classList.contains('magnetic-element') || target.closest('.magnetic-element')) {
        setIsHovered(true);
        setHoverType('magnetic');
      }
      // Text hover
      else if (
        target.tagName.toLowerCase() === 'h1' ||
        target.tagName.toLowerCase() === 'h2' ||
        target.tagName.toLowerCase() === 'h3' ||
        target.tagName.toLowerCase() === 'p' ||
        target.closest('h1, h2, h3, p')
      ) {
        setIsHovered(true);
        setHoverType('text');
      } else {
        setIsHovered(false);
        setHoverType('');
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, rotation]);

  // Adjust scaling/effects depending on what we hover
  const variants = {
    default: {
      scale: 1,
      mixBlendMode: 'normal' as any,
      filter: 'drop-shadow(0px 0px 8px rgba(0,255,204,0.4))'
    },
    link: {
      scale: 1.5,
      mixBlendMode: 'normal' as any,
      filter: 'drop-shadow(0px 0px 15px rgba(0,255,204,0.8))'
    },
    magnetic: {
      scale: 1.3,
      mixBlendMode: 'normal' as any,
      filter: 'drop-shadow(0px 0px 10px rgba(255,0,85,0.6))'
    },
    text: {
      scale: 0.8,
      opacity: 0.5,
      mixBlendMode: 'difference' as any,
      filter: 'none'
    }
  };

  return (
    <>
      <motion.div
        className="custom-cursor"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          rotate: smoothRotation
        }}
        variants={variants}
        animate={isHovered ? hoverType : 'default'}
        transition={{ scale: { type: 'spring', damping: 20, stiffness: 300 } }}
      >
        <svg 
          width="32" 
          height="32" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="var(--accent-blue)" 
          strokeWidth="1.5"
          strokeLinecap="round" 
          strokeLinejoin="round" 
        >
          {/* Main spaceship fuselage pointing UP */}
          <path d="M12 2L2 22l10-5 10 5L12 2z" fill="rgba(0, 255, 204, 0.2)" />
          {/* Glowing Engine thruster */}
          <path d="M12 17v5" stroke="#ff0055" strokeWidth="2.5" />
        </svg>
      </motion.div>
      
      <style>{`
        .custom-cursor {
          position: fixed;
          top: 0;
          left: 0;
          width: 32px;
          height: 32px;
          pointer-events: none;
          z-index: 9999;
          transform-origin: center;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media (max-width: 768px) {
          .custom-cursor {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
