"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

const colors = ["#ffd966", "#ff6fb5", "#c084fc", "#67e8f9", "#86efac", "#ffffff"];

const FireworksCanvas = forwardRef(function FireworksCanvas(_, ref) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const frameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  function animate() {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particlesRef.current = particlesRef.current.filter(
      (particle) => particle.life > 0
    );

    for (const particle of particlesRef.current) {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.035;
      particle.vx *= 0.99;
      particle.life -= 0.012;

      ctx.globalAlpha = Math.max(0, particle.life);
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (particlesRef.current.length > 0) {
      frameRef.current = requestAnimationFrame(animate);
    }
  }

  useImperativeHandle(ref, () => ({
    launch() {
      const canvas = canvasRef.current;
      for (let burst = 0; burst < 7; burst += 1) {
        const centerX = canvas.width * (0.15 + Math.random() * 0.7);
        const centerY = canvas.height * (0.12 + Math.random() * 0.42);
        const color = colors[burst % colors.length];

        for (let i = 0; i < 70; i += 1) {
          const angle = (Math.PI * 2 * i) / 70;
          const speed = 2 + Math.random() * 4.5;
          particlesRef.current.push({
            x: centerX,
            y: centerY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 1.5 + Math.random() * 2.5,
            life: 1,
            color,
          });
        }
      }
      cancelAnimationFrame(frameRef.current);
      animate();
    },
  }));

  return <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />;
});

export default FireworksCanvas;
