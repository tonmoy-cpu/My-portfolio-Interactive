import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    role: "Web Developer Intern",
    company: "IBM SkillsBuild",
    date: "Jun 2025 - Jul 2025",
    location: "Remote",
    points: [
      "Acquired comprehensive knowledge in frontend and backend best practices through 30+ hours of rigorous, structured training modules.",
      "Generated responsive UI components and API integrations as part of a team project and increased the click rate by 20%."
    ],
    tech: ["React", "Express", "Node.js", "Tailwind CSS", "MongoDB"]
  },
  {
    role: "Full Stack Developer",
    company: "Microsoft Learn",
    date: "Aug 2024 - Oct 2024",
    location: "Remote",
    points: [
      "Developed 3 MERN-based web applications using modular and reusable components.",
      "Designed RESTful APIs and integrated authentication with third-party services, achieving a 32% increase in user satisfaction.",
      "Collaborated with 4 developers using Git/GitHub for 50+ PRs, code reviews, version control, and deployment workflows."
    ],
    tech: ["MERN", "Git", "GitHub", "Tailwind CSS"]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 style={{ fontSize: '3rem', color: 'var(--matrix-green)', marginBottom: '40px', borderBottom: '2px solid var(--border-color)', display: 'inline-block', paddingBottom: '10px' }}>
          // SYSTEM.WORK_EXPERIENCE
        </h2>

        <div style={{ position: 'relative', paddingLeft: '30px' }}>
          {/* Vertical line */}
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '2px', background: 'var(--matrix-green)', opacity: 0.3 }}></div>
          
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="card"
              style={{ marginBottom: '30px', position: 'relative' }}
            >
              {/* Timeline Dot */}
              <div style={{ position: 'absolute', left: '-36px', top: '30px', width: '14px', height: '14px', borderRadius: '50%', background: 'var(--bg-color)', border: '2px solid var(--matrix-green)', zIndex: 2 }}></div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '15px' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '5px' }}>{exp.role}</h3>
                  <h4 style={{ fontSize: '1.1rem', color: 'var(--matrix-green)', fontFamily: 'Fira Code', textTransform: 'none' }}>{exp.company}</h4>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ color: 'var(--text-secondary)' }}>{exp.date}</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{exp.location}</p>
                </div>
              </div>
              
              <ul style={{ listStyleType: 'none', padding: 0, marginBottom: '20px' }}>
                {exp.points.map((point, i) => (
                  <li key={i} style={{ position: 'relative', paddingLeft: '20px', marginBottom: '10px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    <span style={{ position: 'absolute', left: 0, color: 'var(--matrix-green)' }}>&gt;</span>
                    {point}
                  </li>
                ))}
              </ul>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {exp.tech.map((tech, i) => (
                  <span key={i} style={{ background: 'rgba(0, 255, 0, 0.1)', color: 'var(--matrix-green)', padding: '5px 10px', borderRadius: '4px', fontSize: '0.8rem', border: '1px solid var(--border-color)' }}>
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
