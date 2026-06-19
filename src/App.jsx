import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import BinaryBackground from './components/BinaryBackground';

function App() {
  return (
    <div className="app-container">
      <nav style={{ position: 'fixed', top: 0, width: '100%', padding: '20px', zIndex: 100, background: 'rgba(5, 5, 5, 0.8)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'center' }}>
        <ul style={{ display: 'flex', gap: '20px', listStyle: 'none', margin: 0, padding: 0, flexWrap: 'wrap', justifyContent: 'center' }}>
          <li><a href="#hero" style={{ fontFamily: 'Orbitron', fontSize: '0.9rem' }}>// INIT</a></li>
          <li><a href="#about" style={{ fontFamily: 'Orbitron', fontSize: '0.9rem' }}>// ABOUT</a></li>
          <li><a href="#experience" style={{ fontFamily: 'Orbitron', fontSize: '0.9rem' }}>// EXP</a></li>
          <li><a href="#projects" style={{ fontFamily: 'Orbitron', fontSize: '0.9rem' }}>// PROJECTS</a></li>
          <li><a href="#skills" style={{ fontFamily: 'Orbitron', fontSize: '0.9rem' }}>// SKILLS</a></li>
          <li><a href="#education" style={{ fontFamily: 'Orbitron', fontSize: '0.9rem' }}>// EDU</a></li>
          <li><a href="#contact" style={{ fontFamily: 'Orbitron', fontSize: '0.9rem' }}>// CONTACT</a></li>
        </ul>
        
        <a 
          href="https://drive.google.com/file/d/1oAh_HghcuX7Bn2gQ-L_Dzc_z20C6tmyS/view?usp=sharing"
          target="_blank"
          rel="noreferrer"
          style={{ 
            position: 'absolute', 
            right: '20px', 
            top: '50%', 
            transform: 'translateY(-50%)', 
            padding: '8px 16px', 
            background: 'rgba(0, 255, 0, 0.1)', 
            border: '1px solid var(--matrix-green)',
            color: 'var(--matrix-green)', 
            textDecoration: 'none', 
            fontFamily: 'Orbitron', 
            fontSize: '0.8rem', 
            borderRadius: '4px',
            transition: 'all 0.3s ease'
          }}
          className="resume-btn"
        >
          GET RESUME
        </a>
      </nav>

      <main>
        <Hero />
        
        <div style={{ position: 'relative' }}>
          {/* Constrained sticky background for middle sections */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1 }}>
            <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>
              <BinaryBackground />
            </div>
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Education />
          </div>
        </div>

        <Contact />
      </main>
    </div>
  );
}

export default App;
