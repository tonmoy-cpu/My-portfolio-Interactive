import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 style={{ fontSize: '3rem', color: 'var(--matrix-green)', marginBottom: '40px', borderBottom: '2px solid var(--border-color)', display: 'inline-block', paddingBottom: '10px' }}>
          // SYSTEM.EDUCATION
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px' }}>
          {/* Education Card */}
          <motion.div className="card" whileHover={{ y: -5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <BookOpen size={28} color="var(--matrix-green)" />
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>Degree</h3>
            </div>
            <h4 style={{ fontSize: '1.2rem', color: 'var(--matrix-green)', marginBottom: '5px', fontFamily: 'Fira Code', textTransform: 'none' }}>B.Tech in Computer Science Engineering</h4>
            <p style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>KIET Group of Institutions | Ghaziabad, India</p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>Aug 2022 - 2026</p>
            <div style={{ display: 'inline-block', padding: '5px 15px', border: '1px solid var(--matrix-green)', borderRadius: '4px', color: 'var(--matrix-green)', fontFamily: 'Orbitron' }}>
              CGPA: 7.48 / 10
            </div>
          </motion.div>

          {/* Awards & Certifications Card */}
          <motion.div className="card" whileHover={{ y: -5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <Award size={28} color="var(--matrix-green)" />
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>Achievements & Certs</h3>
            </div>
            
            <h4 style={{ color: 'var(--matrix-green)', marginBottom: '10px', fontSize: '1.1rem', fontFamily: 'Fira Code' }}>Achievements:</h4>
            <ul style={{ listStyleType: 'none', padding: 0, marginBottom: '20px' }}>
              <li style={{ position: 'relative', paddingLeft: '20px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--matrix-green)' }}>&gt;</span>
                2nd Place in Mini-Project Exhibition among 50+ participants.
              </li>
            </ul>

            <h4 style={{ color: 'var(--matrix-green)', marginBottom: '10px', fontSize: '1.1rem', fontFamily: 'Fira Code' }}>Certifications:</h4>
            <ul style={{ listStyleType: 'none', padding: 0 }}>
              <li style={{ position: 'relative', paddingLeft: '20px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '15px' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--matrix-green)' }}>&gt;</span>
                <strong style={{ color: 'var(--text-primary)' }}>JavaScript Essential Training</strong><br/>
                LinkedIn Learning (Jul 2023 - Oct 2024)
              </li>
              <li style={{ position: 'relative', paddingLeft: '20px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--matrix-green)' }}>&gt;</span>
                <strong style={{ color: 'var(--text-primary)' }}>Programming Foundations: Object-Oriented Design</strong><br/>
                LinkedIn Learning (Sep 2023 - Jun 2025)
              </li>
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
