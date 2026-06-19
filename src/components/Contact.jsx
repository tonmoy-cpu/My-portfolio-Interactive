import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Globe, Code } from 'lucide-react';
import Spline from '@splinetool/react-spline';

const Contact = () => {
  return (
    <section id="contact" className="section-container" style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Background 3D Element */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, opacity: 0.8, pointerEvents: 'auto' }}>
        <Spline scene="https://prod.spline.design/16VLx-p9S-lMtARp/scene.splinecode" />
      </div>

      <motion.div
        style={{ position: 'relative', zIndex: 1 }}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 style={{ fontSize: '3rem', color: 'var(--matrix-green)', marginBottom: '40px', borderBottom: '2px solid var(--border-color)', display: 'inline-block', paddingBottom: '10px' }}>
          // SYSTEM.CONTACT
        </h2>

        <div className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
          <h3 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '30px', color: 'var(--text-primary)' }}>
            Initiate Connection
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
            <a href="mailto:tonmoymukherjee31@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '15px', color: 'var(--text-secondary)', fontSize: '1.2rem', textDecoration: 'none' }} className="contact-link">
              <Mail color="var(--matrix-green)" /> tonmoymukherjee31@gmail.com
            </a>
            
            <a href="tel:+919641943996" style={{ display: 'flex', alignItems: 'center', gap: '15px', color: 'var(--text-secondary)', fontSize: '1.2rem', textDecoration: 'none' }} className="contact-link">
              <Phone color="var(--matrix-green)" /> +91 9641943996
            </a>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
              <MapPin color="var(--matrix-green)" /> Ghaziabad, India
            </div>
            
            <div style={{ display: 'flex', gap: '30px', marginTop: '30px' }}>
              <a href="https://github.com/tonmoy-cpu" target="_blank" rel="noreferrer" style={{ padding: '15px', border: '1px solid var(--border-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="btn-icon">
                <Code size={24} />
              </a>
              <a href="https://www.linkedin.com/in/tonmoy-mukherjee-222673208/" target="_blank" rel="noreferrer" style={{ padding: '15px', border: '1px solid var(--border-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="btn-icon">
                <Globe size={24} />
              </a>
            </div>
          </div>
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '60px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <p>SYSTEM TERMINATED. EOF.</p>
          <p style={{ color: 'var(--matrix-dark)', marginTop: '10px' }}>© 2026 TONMOY MUKHERJEE</p>
        </div>
      </motion.div>
      <style>{`
        .btn-icon { color: var(--matrix-green); transition: all 0.3s; }
        .btn-icon:hover { background: var(--matrix-green); color: var(--bg-color) !important; box-shadow: 0 0 15px rgba(0,255,0,0.4); }
        .contact-link:hover { color: var(--matrix-green) !important; }
      `}</style>
    </section>
  );
};

export default Contact;
