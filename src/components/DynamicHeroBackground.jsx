import React, { useEffect, useRef } from 'react';

const DynamicHeroBackground = ({ children, variant = 'default', particles = true }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!particles) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particlesArray = [];
    const mouse = { x: null, y: null };

    const css = getComputedStyle(document.documentElement);
    const themeBg = (css.getPropertyValue('--theme-background') || '').trim();
    const themeAccent = (css.getPropertyValue('--theme-accent') || '').trim();

    const hexToRgb = (hex) => {
      const h = hex.replace('#', '').trim();
      if (h.length === 3) {
        const r = parseInt(h[0] + h[0], 16);
        const g = parseInt(h[1] + h[1], 16);
        const b = parseInt(h[2] + h[2], 16);
        return { r, g, b };
      }
      if (h.length === 6) {
        const r = parseInt(h.slice(0, 2), 16);
        const g = parseInt(h.slice(2, 4), 16);
        const b = parseInt(h.slice(4, 6), 16);
        return { r, g, b };
      }
      return { r: 255, g: 255, b: 255 };
    };

    const { r: accentR, g: accentG, b: accentB } = hexToRgb(themeAccent);
    const { r: bgR, g: bgG, b: bgB } = hexToRgb(themeBg);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 1;
        this.speedY = (Math.random() - 0.5) * 1;
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            this.speedX += (dx / distance) * 0.3;
            this.speedY += (dy / distance) * 0.3;
          }
        }

        this.speedX *= 0.98;
        this.speedY *= 0.98;
      }

      draw() {
        ctx.fillStyle = `rgba(${accentR}, ${accentG}, ${accentB}, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < 50; i++) {
      particlesArray.push(new Particle());
    }

    const drawLines = () => {
      for (let i = 0; i < particlesArray.length; i++) {
        for (let j = i; j < particlesArray.length; j++) {
          const dx = particlesArray[i].x - particlesArray[j].x;
          const dy = particlesArray[i].y - particlesArray[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.strokeStyle = `rgba(${accentR}, ${accentG}, ${accentB}, ${0.1 * (1 - distance / 100)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
            ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.fillStyle = `rgba(${bgR}, ${bgG}, ${bgB}, 0.1)`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }

      drawLines();
      requestAnimationFrame(animate);
    };

    animate();

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [particles]);

  const bgVariants = {
    default: 'from-background via-secondary to-background',
    accent: 'from-secondary via-background to-secondary',
    light: 'from-secondary via-secondary to-background',
  };

  return (
    <div className={`relative overflow-hidden bg-gradient-to-b ${bgVariants[variant]}`}>
      {particles && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 opacity-40"
          style={{ pointerEvents: 'auto' }}
        />
      )}

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/50 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary/50 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-primary/50 rounded-full blur-2xl animate-pulse" />
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default DynamicHeroBackground;