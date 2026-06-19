import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Code, Database, Globe } from 'lucide-react';

const About = () => {
  const metrics = [
    { icon: <Cpu size={32} />, value: '7.48/10', label: 'CGPA (B.Tech CSE)' },
    { icon: <Code size={32} />, value: '20+', label: 'Tech Mastered' },
    { icon: <Database size={32} />, value: '3+', label: 'Databases' },
    { icon: <Globe size={32} />, value: '50+', label: 'GitHub PRs' }
  ];

  return (
    <section id="about" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 style={{ fontSize: '3rem', color: 'var(--matrix-green)', marginBottom: '40px', borderBottom: '2px solid var(--border-color)', display: 'inline-block', paddingBottom: '10px' }}>
          // SYSTEM.ABOUT
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: '-15px', top: 0, bottom: 0, width: '2px', background: 'var(--matrix-green)', opacity: 0.5 }}></div>
            <p style={{ fontSize: '1.2rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
              I am <span style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>Tonmoy Mukherjee</span>, a recent B.Tech Computer Science Engineering graduate from KIET Group of Institutions (Batch of 2026). My core logic is generating responsive UI components, engineering RESTful APIs, and deploying full-stack architectures.
              <br/><br/>
              I thrive in dark modes, command lines, and the deep aesthetic of raw computing. From AI-driven platforms to real-time aggregators, I build to scale and optimize for performance.
            </p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
            {metrics.map((metric, idx) => (
              <motion.div 
                key={idx}
                className="card"
                whileHover={{ scale: 1.05, y: -5 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', justifyContent: 'center' }}
              >
                <div style={{ color: 'var(--matrix-green)', marginBottom: '15px' }}>{metric.icon}</div>
                <h3 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', marginBottom: '5px', fontFamily: 'Orbitron' }}>{metric.value}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase' }}>{metric.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
