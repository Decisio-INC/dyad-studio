'use client';

import React, { useEffect, useRef } from 'react';

export const HeroAbstractVisual: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let targetX = 0;
    let targetY = 0;
    const p1 = { x: 0, y: 0, vx: 0, vy: 0 };
    const p2 = { x: 0, y: 0, vx: 0, vy: 0 };

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      p1.x = rect.width * 0.35;
      p1.y = rect.height * 0.5;
      p2.x = rect.width * 0.65;
      p2.y = rect.height * 0.5;
      targetX = rect.width * 0.5;
      targetY = rect.height * 0.5;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches && e.touches[0]) {
        const rect = canvas.getBoundingClientRect();
        targetX = e.touches[0].clientX - rect.left;
        targetY = e.touches[0].clientY - rect.top;
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('touchmove', handleTouchMove, { passive: true });

    let time = 0;
    const animate = () => {
      time += 0.02;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      const attraction = 0.03;
      const friction = 0.88;

      const center1X = w * 0.38 + Math.sin(time * 0.8) * 40;
      const center1Y = h * 0.5 + Math.cos(time * 0.7) * 20;
      const center2X = w * 0.62 + Math.cos(time * 0.9) * 40;
      const center2Y = h * 0.5 + Math.sin(time * 0.6) * 20;

      p1.vx += (center1X + (targetX - center1X) * 0.4 - p1.x) * attraction;
      p1.vy += (center1Y + (targetY - center1Y) * 0.4 - p1.y) * attraction;
      p2.vx += (center2X + (targetX - center2X) * 0.4 - p2.x) * attraction;
      p2.vy += (center2Y + (targetY - center2Y) * 0.4 - p2.y) * attraction;

      p1.vx *= friction;
      p1.vy *= friction;
      p2.vx *= friction;
      p2.vy *= friction;

      p1.x += p1.vx;
      p1.y += p1.vy;
      p2.x += p2.vx;
      p2.y += p2.vy;

      // Draw the 7 resonant harmonic wave arcs
      ctx.strokeStyle = '#EAEAEA';
      ctx.lineWidth = 1;
      for (let i = 0; i < 7; i++) {
        ctx.beginPath();
        const offset = (i - 3) * 16;
        ctx.moveTo(p1.x, p1.y + offset);
        const cx = (p1.x + p2.x) / 2;
        const cy = (p1.y + p2.y) / 2 + Math.sin(time * 2 + i) * 24;
        ctx.quadraticCurveTo(cx, cy, p2.x, p2.y + offset);
        ctx.stroke();
      }

      // Connecting dyadic resonant cord
      ctx.strokeStyle = '#B6A18A';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();

      // Entity A (Obsidian black)
      ctx.fillStyle = '#171717';
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, 6, 0, Math.PI * 2);
      ctx.fill();

      // Entity B (Warm mineral)
      ctx.fillStyle = '#B6A18A';
      ctx.beginPath();
      ctx.arc(p2.x, p2.y, 6, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[260px] sm:h-[300px] md:h-[340px] bg-white rounded-2xl overflow-hidden cursor-crosshair select-none flex flex-col justify-between"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-white/80 backdrop-blur-xs border border-[#EAEAEA] rounded-full text-[10px] font-mono tracking-widest text-neutral-600 uppercase pointer-events-none whitespace-nowrap shadow-xs">
        ● RÉSONANCE DYADIQUE INTERACTIVE — DÉPLACEZ LE CURSEUR
      </div>
    </div>
  );
};
