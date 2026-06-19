import React from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import Spline from '@splinetool/react-spline';

const Hero = () => {
  return (
    <section id="hero" className="section-container" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100vh', position: 'relative' }}>
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        style={{ zIndex: 2, position: 'relative' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <Terminal size={32} color="var(--matrix-green)" />
          <span style={{ color: 'var(--matrix-green)', fontSize: '1.2rem', fontFamily: 'Orbitron' }}>SYSTEM.READY()</span>
        </div>
        
        <h1 className="glitch-text" data-text="TONMOY MUKHERJEE" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', margin: '0 0 20px 0', lineHeight: 1.1 }}>
          TONMOY MUKHERJEE
        </h1>
        
        <h2 style={{ color: 'var(--text-secondary)', fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', marginBottom: '30px' }}>
          <span style={{ color: 'var(--text-primary)' }}>Full Stack</span> Web Developer
        </h2>
        
        <p style={{ maxWidth: '600px', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '40px', color: 'var(--text-secondary)' }}>
          Focused on the MERN stack, REST APIs, and backend-heavy web applications. 
          Building the dark, the logical, and the binary.
        </p>
        
        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="#projects" className="btn">EXECUTE_PROJECTS</a>
          <a href="#contact" className="btn" style={{ background: 'var(--matrix-green)', color: 'var(--bg-color)' }}>INITIATE_CONTACT</a>
        </div>
      </motion.div>

      {/* 3D Element */}
      <div 
        style={{ 
          position: 'absolute', 
          right: '0', 
          top: '0', 
          width: '50vw', 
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
