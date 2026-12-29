import React, { useRef, useEffect } from 'react';

const Starfield = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    let mouse = { x: -1000, y: -1000 };
    
    // Resize handler
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', handleResize);

    // Mouse handlers
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Particle System
    class Star {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.baseX = this.x;
        this.baseY = this.y;
        this.size = Math.random() * 1.5 + 0.5;
        this.baseSize = this.size;
        this.density = (Math.random() * 30) + 1;
        this.twinklePhase = Math.random() * Math.PI * 2;
        this.twinkleSpeed = 0.02 + Math.random() * 0.03;
        // Primary colors: Soft blue-violet to electric cyan
        this.isElectric = Math.random() > 0.8;
      }

      update() {
        // Twinkling
        this.twinklePhase += this.twinkleSpeed;
        const opacity = (Math.sin(this.twinklePhase) * 0.3) + 0.5; // 0.2 to 0.8
        
        // Mouse interaction (Magnetic Attraction)
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        let forceDirectionX = dx / distance;
        let forceDirectionY = dy / distance;
        
        const maxDistance = 150;
        let force = (maxDistance - distance) / maxDistance;
        let directionX = forceDirectionX * force * this.density;
        let directionY = forceDirectionY * force * this.density;

        if (distance < maxDistance) {
          this.x += directionX * 0.1;
          this.y += directionY * 0.1;
          this.size = this.baseSize * 1.5;
        } else {
          // Return to base position smoothly
          if (this.x !== this.baseX) {
            let dx = this.x - this.baseX;
            this.x -= dx * 0.05;
          }
          if (this.y !== this.baseY) {
            let dy = this.y - this.baseY;
            this.y -= dy * 0.05;
          }
          this.size = this.baseSize;
        }

        // Draw
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        if (this.isElectric) {
          ctx.fillStyle = `rgba(6, 182, 212, ${opacity})`; // Cyan
        } else {
          ctx.fillStyle = `rgba(138, 43, 226, ${opacity})`; // Blue-violet
        }
        ctx.fill();
      }
    }

    const starArray = [];
    const numStars = 250;
    for (let i = 0; i < numStars; i++) {
      starArray.push(new Star());
    }

    // Trails logic
    const trails = [];
    const maxTrails = 30;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Update and draw stars
      for (let i = 0; i < starArray.length; i++) {
        starArray[i].update();
      }

      // Constellation Links
      const maxLinkDistance = 80;
      for (let a = 0; a < starArray.length; a++) {
        for (let b = a; b < starArray.length; b++) {
          let dx = starArray[a].x - starArray[b].x;
          let dy = starArray[a].y - starArray[b].y;
          let distance = Math.sqrt(dx * dx + dy * dy);

          // Only draw links near the mouse to avoid cluttering the screen
          let mouseDistA = Math.sqrt(Math.pow(mouse.x - starArray[a].x, 2) + Math.pow(mouse.y - starArray[a].y, 2));
          let mouseDistB = Math.sqrt(Math.pow(mouse.x - starArray[b].x, 2) + Math.pow(mouse.y - starArray[b].y, 2));

          if (distance < maxLinkDistance && (mouseDistA < 180 || mouseDistB < 180)) {
            let opacity = 1 - (distance / maxLinkDistance);
            ctx.strokeStyle = `rgba(6, 182, 212, ${opacity * 0.4})`; // Electric cyan links
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(starArray[a].x, starArray[a].y);
            ctx.lineTo(starArray[b].x, starArray[b].y);
            ctx.stroke();
          }
        }
      }

      // Trail Particles
      if (mouse.x !== -1000) {
        if (trails.length < maxTrails || Math.random() > 0.5) {
          trails.push({
            x: mouse.x + (Math.random() * 20 - 10),
            y: mouse.y + (Math.random() * 20 - 10),
            size: Math.random() * 2,
            life: 1.0
          });
        }
      }
      
      for (let i = trails.length - 1; i >= 0; i--) {
        const t = trails[i];
        t.life -= 0.05;
        if (t.life <= 0) {
          trails.splice(i, 1);
        } else {
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(6, 182, 212, ${t.life * 0.5})`;
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -2,
        pointerEvents: 'none'
      }}
    />
  );
};

export default Starfield;
