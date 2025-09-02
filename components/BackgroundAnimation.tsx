import React, { useRef, useEffect } from 'react';

const BackgroundAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const emoji = '🦋';
    let resizeTimeout: ReturnType<typeof setTimeout>;

    // Handle high-DPI displays for crisp rendering
    const dpr = window.devicePixelRatio || 1;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      emoji: string;
      size: number;
      angle: number;
      angleTimer: number;

      constructor() {
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
        this.emoji = emoji;
        
        this.size = 12 + Math.random() * 24; // Size from 12px to 36px
        const speedFactor = (40 - this.size) / 28;
        
        const speed = 0.7 * speedFactor;
        this.angle = Math.random() * 2 * Math.PI;
        this.angleTimer = Math.random() * 100;
        this.vx = Math.cos(this.angle) * speed;
        this.vy = Math.sin(this.angle) * speed;
      }

      update() {
        this.angleTimer--;
        if (this.angleTimer <= 0) {
          // Periodically adjust the angle to create a curving path
          this.angle += (Math.random() - 0.5) * 0.8; // Change angle
          this.angleTimer = 30 + Math.random() * 60; // Reset timer

          const speedFactor = (40 - this.size) / 28;
          const speed = 0.7 * speedFactor;
          this.vx = Math.cos(this.angle) * speed;
          this.vy = Math.sin(this.angle) * speed;
        }

        this.x += this.vx;
        this.y += this.vy;

        // Bounce off the edges and update angle
        const bouncedX = this.x - this.size/2 < 0 || this.x + this.size/2 > window.innerWidth;
        const bouncedY = this.y - this.size/2 < 0 || this.y + this.size/2 > window.innerHeight;

        if (bouncedX) {
            this.vx *= -1;
        }
        if (bouncedY) {
            this.vy *= -1;
        }
        
        if (bouncedX || bouncedY) {
            this.angle = Math.atan2(this.vy, this.vx);
        }
      }

      draw() {
        ctx.font = `${this.size}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.emoji, this.x, this.y);
      }
    }

    const init = () => {
      resizeCanvas();
      particles = [];
      // Optimized particle count for smooth performance on all devices
      const particleCount = Math.min(60, Math.floor((window.innerWidth * window.innerHeight) / 40000));
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      // Use logical width/height for clearing, scaled by DPR
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    // Debounce the resize handler to avoid performance issues
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(init, 150);
    };

    init();
    animate();

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      clearTimeout(resizeTimeout);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0" style={{ pointerEvents: 'none' }} />;
};

export default BackgroundAnimation;
