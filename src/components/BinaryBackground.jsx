import React, { useEffect, useRef } from 'react';

const BinaryBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    let animationFrameId;
    let particles = [];
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const numParticles = Math.floor((window.innerWidth * window.innerHeight) / 12000); // Adjust density
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          speed: 0.5 + Math.random() * 1.5,
          size: 14 + Math.random() * 14,
          char: Math.random() > 0.5 ? '1' : '0',
          opacity: 0.1 + Math.random() * 0.6
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#0f0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      particles.forEach(p => {
        ctx.font = `${p.size}px "Fira Code", monospace`;
        ctx.fillStyle = `rgba(0, 255, 0, ${p.opacity})`;
        ctx.fillText(p.char, p.x, p.y);
        
        // Move upwards
        p.y -= p.speed;
        
        // Occasionally flip the bit for matrix effect
        if (Math.random() < 0.02) {
          p.char = p.char === '1' ? '0' : '1';
        }

        // Reset if it goes off screen top
        if (p.y + p.size < 0) {
          p.y = canvas.height + p.size;
          p.x = Math.random() * canvas.width;
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{ 
        width: '100%', 
        height: '100%', 
        display: 'block',
        opacity: 0.7 
      }} 
    />
  );
};

export default BinaryBackground;
