import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  { category: "Programming", items: ["JavaScript", "TypeScript", "C", "C++", "SQL", ".NET", "Java", "Python"] },
  { category: "Frameworks & Libs", items: ["React.js", "Next.js", "Node.js", "FastAPI", "Tailwind CSS", "Express", "Redux", "REST API"] },
  { category: "Databases", items: ["MongoDB", "MySQL", "Firebase"] },
  { category: "Tools & Platforms", items: ["Git", "GitHub", "npm", "VS Code", "Postman", "Vercel", "Render", "CI/CD", "Webpack", "Vite", "Linux"] },
  { category: "AI Tools", items: ["Claude", "ChatGPT", "Gemini"] }
];

const Skills = () => {
  return (
    <section id="skills" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 style={{ fontSize: '3rem', color: 'var(--matrix-green)', marginBottom: '40px', borderBottom: '2px solid var(--border-color)', display: 'inline-block', paddingBottom: '10px' }}>
          // SYSTEM.SKILLS
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
          {skillsData.map((skillGroup, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card"
            >
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '15px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', fontFamily: 'Fira Code' }}>
                [{skillGroup.category}]
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {skillGroup.items.map((item, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.1, backgroundColor: 'var(--matrix-green)', color: 'var(--bg-color)', border: '1px solid var(--matrix-green)' }}
                    style={{ 
                      padding: '8px 12px', 
                      background: 'rgba(0,255,0,0.05)', 
                      border: '1px solid var(--border-color)', 
                      borderRadius: '4px',
                      color: 'var(--text-secondary)',
                      fontSize: '0.9rem',
                      cursor: 'default',
                      transition: 'all 0.2s',
                      fontFamily: 'Fira Code'
                    }}
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
