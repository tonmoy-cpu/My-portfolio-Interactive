import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import Spline from '@splinetool/react-spline';

const Hero = () => {
  const splineContainerRef = useRef(null);

  useEffect(() => {
    const container = splineContainerRef.current;
    if (!container) return;

    const stopWheel = (e) => {
      // Stop the wheel event from reaching the Spline canvas (prevents zoom)
      // but do NOT preventDefault so the page still scrolls normally.
      e.stopPropagation();
    };

    container.addEventListener('wheel', stopWheel, { capture: true });
    return () => container.removeEventListener('wheel', stopWheel, { capture: true });
  }, []);

  return (
    <section id="hero" className="section-container" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100vh', position: 'relative' }}>
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        style={{ zIndex: 2, position: 'relative', pointerEvents: 'none' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <Terminal size={32} color="var(--matrix-green)" />
          <span style={{ color: 'var(--matrix-green)', fontSize: '1.2rem', fontFamily: 'Orbitron' }}>SYSTEM.READY()</span>
        </div>
        
        <h1 className="glitch-text" data-text="TONMOY MUKHERJEE" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', margin: '0 0 20px 0', lineHeight: 1.1, textShadow: '0 0 10px rgba(0, 255, 0, 0.4), 0 0 20px rgba(0, 255, 0, 0.2)' }}>
          TONMOY MUKHERJEE
        </h1>
        
        <h2 style={{ 
          color: 'var(--text-secondary)', 
          fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', 
          marginBottom: '30px',
          background: 'rgba(5, 5, 5, 0.8)',
          backdropFilter: 'blur(8px)',
          padding: '12px 24px',
          borderRadius: '4px',
          display: 'inline-block',
          boxShadow: '0 4px 15px rgba(0,0,0,0.6)',
          border: '1px solid rgba(0, 255, 0, 0.15)',
          borderLeft: '4px solid var(--matrix-green)',
          marginLeft: '-28px'
        }}>
          <span style={{ color: 'var(--text-primary)' }}>Full Stack</span> Web Developer
        </h2>
        
        <p style={{ 
          maxWidth: '600px', 
          fontSize: '1.1rem', 
          lineHeight: 1.6, 
          marginBottom: '40px', 
          color: '#fff',
          textShadow: '0 0 8px var(--matrix-green), 0 0 16px var(--matrix-green)',
          background: 'rgba(5, 5, 5, 0.8)',
          backdropFilter: 'blur(8px)',
          padding: '24px',
          borderRadius: '4px',
          border: '1px solid rgba(0, 255, 0, 0.1)',
          borderLeft: '4px solid var(--matrix-green)',
          boxShadow: '0 0 20px rgba(0, 0, 0, 0.5)',
          marginLeft: '-28px'
        }}>
          Focused on the MERN stack, REST APIs, and backend-heavy web applications. 
          Building the dark, the logical, and the binary.
        </p>
        
        <div style={{ display: 'flex', gap: '20px', pointerEvents: 'auto' }}>
          <a href="#projects" className="btn" style={{ padding: '12px 30px' }}>EXECUTE_PROJECTS</a>
          <a href="#contact" className="btn" style={{ background: 'var(--matrix-green)', color: 'var(--bg-color)', padding: '12px 30px', boxShadow: '0 0 15px rgba(0, 255, 0, 0.4)' }}>INITIATE_CONTACT</a>
        </div>
      </motion.div>

      {/* Full Hero Blur Background */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, width: '100%', height: '100%',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        background: 'radial-gradient(circle at center, rgba(0,0,0,0) 0%, rgba(5,5,5,0.4) 100%)',
        zIndex: 0
      }} />

      {/* 3D Element */}
      <div
        ref={splineContainerRef}
        style={{ 
          position: 'absolute', 
          left: '10vw', 
          top: '0', 
          width: '100vw', 
          height: '100vh', 
          zIndex: 1
        }}
      >
        <Spline scene="https://prod.spline.design/L8JwlrBuhGSjImck/scene.splinecode" />
      </div>
    </section>
  );
};

export default Hero;
