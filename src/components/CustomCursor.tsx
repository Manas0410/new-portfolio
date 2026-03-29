import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Spring config for smooth trailing effect
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const [isHovered, setIsHovered] = React.useState(false);
  const [hoverType, setHoverType] = React.useState<'link' | 'text' | 'magnetic' | ''>('');

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16); // Center offset
      cursorY.set(e.clientY - 16); // Center offset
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
  }, [cursorX, cursorY]);

  // Define variants based on hover state
  const variants = {
    default: {
      width: 32,
      height: 32,
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.5)',
      mixBlendMode: 'normal' as any,
    },
    link: {
      width: 64,
      height: 64,
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid var(--accent-blue)',
      mixBlendMode: 'normal' as any,
    },
    magnetic: {
      width: 48,
      height: 48,
      backgroundColor: 'transparent',
      border: '2px solid var(--accent-purple)',
      mixBlendMode: 'normal' as any,
    },
    text: {
      width: 120,
      height: 120,
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: 'none',
      mixBlendMode: 'difference' as any,
    }
  };

  return (
    <>
      <motion.div
        className="custom-cursor"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        variants={variants}
        animate={isHovered ? hoverType : 'default'}
        transition={{ type: 'spring', damping: 25, stiffness: 300, mass: 0.5 }}
      />
      
      {/* Tiny center dot */}
      <motion.div
        className="cursor-dot"
        style={{
          x: useSpring(cursorX, { damping: 40, stiffness: 400 }),
          y: useSpring(cursorY, { damping: 40, stiffness: 400 }),
        }}
        animate={{
          opacity: isHovered && hoverType === 'text' ? 0 : 1,
          scale: isHovered ? 0.5 : 1
        }}
      />

      <style>{`
        .custom-cursor {
          position: fixed;
          top: 0;
          left: 0;
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(2px);
        }
        
        .cursor-dot {
          position: fixed;
          top: 14px;
          left: 14px;
          width: 4px;
          height: 4px;
          background-color: var(--text-primary);
          border-radius: 50%;
          pointer-events: none;
          z-index: 10000;
        }

        @media (max-width: 768px) {
          .custom-cursor, .cursor-dot {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
