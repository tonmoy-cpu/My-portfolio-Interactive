import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';

const projects = [
  {
    title: "Bulletin",
    subtitle: "News Curation Website",
    date: "Oct 2025 - Nov 2025",
    description: "Developed a real-time news aggregation platform integrating the NewsData.io API to fetch and display 1,000+ live news articles daily. Implemented filters and deployed on Vercel/Render.",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    links: { github: "#", live: "https://the-bulletin-boh6.vercel.app/" }
  },
  {
    title: "ChatBotX",
    subtitle: "Real-time AI Chat App",
    date: "Sep 2023 - Apr 2024",
    description: "Built a real-time chat application supporting group and multi-user messaging with JWT-based secure authentication. Integrated ChatGPT API for AI-assisted conversational responses.",
    tech: ["MERN", "WebSockets", "ChatEngine", "ChatGPT API"],
    links: { github: "https://github.com/tonmoy-cpu/Chat-APP", live: "#" }
  },
  {
    title: "Scraply",
    subtitle: "E-Waste Management Platform",
    date: "Mar 2024 - Nov 2025",
    description: "Developed an e-waste platform for pickup scheduling and tracking. Integrated an ML model to forecast scrap prices and introduced eco-reward credits.",
    tech: ["MERN", "Machine Learning", "Node.js", "Tailwind CSS"],
    links: { github: "https://github.com/tonmoy-cpu/Scraply-development", live: "https://scraply-deployment.vercel.app/" }
  },
  {
    title: "HireIT",
    subtitle: "AI Recruitment Platform",
    date: "Feb 2025 - Dec 2025",
    description: "Designed AI-driven resume parsing and automated candidate-job matching workflows. Architected document analysis workflows using Nanonets and Gemini API.",
    tech: ["MERN", "Nanonets", "Gemini API", "SPA"],
    links: { github: "https://github.com/tonmoy-cpu/Hiring-platform-Beta", live: "https://hire-on-three.vercel.app/" }
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 style={{ fontSize: '3rem', color: 'var(--matrix-green)', marginBottom: '40px', borderBottom: '2px solid var(--border-color)', display: 'inline-block', paddingBottom: '10px' }}>
          // SYSTEM.PROJECTS
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px' }}>
          {projects.map((proj, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="card"
              style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '5px' }}>{proj.title}</h3>
                  <p style={{ color: 'var(--matrix-green)', fontSize: '0.9rem', fontFamily: 'Fira Code' }}>{proj.subtitle}</p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <a href={proj.links.github} style={{ color: 'var(--text-secondary)' }}><Code size={20} /></a>
                  <a href={proj.links.live} style={{ color: 'var(--matrix-green)' }}><ExternalLink size={20} /></a>
                </div>
              </div>
              
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '15px' }}>{proj.date}</p>
              
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px', flexGrow: 1 }}>
                {proj.description}
              </p>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: 'auto' }}>
                {proj.tech.map((tech, i) => (
                  <span key={i} style={{ color: 'var(--matrix-green)', fontSize: '0.8rem', fontFamily: 'Fira Code' }}>
                    #{tech}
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

export default Projects;
