import React from 'react';
import { useEffect, useRef } from 'react';

export default function Effects() {
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    function move(event) {
      for (const element of [cursor, dot]) {
        element.style.left = `${event.clientX}px`;
        element.style.top = `${event.clientY}px`;
      }
    }
    const targets = document.querySelectorAll('a, button, .project-card, .cert-card, .skill-tag');
    function enter() {
      cursor.style.width = cursor.style.height = '32px';
      cursor.style.borderColor = 'var(--neon2)';
    }
    function leave() {
      cursor.style.width = cursor.style.height = '16px';
      cursor.style.borderColor = 'var(--neon)';
    }
    document.addEventListener('mousemove', move);
    targets.forEach(element => {
      element.addEventListener('mouseenter', enter);
      element.addEventListener('mouseleave', leave);
    });
    return () => {
      document.removeEventListener('mousemove', move);
      targets.forEach(element => {
        element.removeEventListener('mouseenter', enter);
        element.removeEventListener('mouseleave', leave);
      });
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;
    const chars = '0123456789ABCDEF<>{}[]|/\\αβγδεζηθ∑∏∂∇';
    const fontSize = 13;
    let drops;
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drops = Array(Math.floor(canvas.width / fontSize)).fill(1);
    }
    resize();
    window.addEventListener('resize', resize);
    const timer = setInterval(() => {
      context.fillStyle = 'rgba(5,5,8,0.05)';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.font = `${fontSize}px Share Tech Mono, monospace`;
      drops.forEach((drop, index) => {
        context.fillStyle = Math.random() > 0.97 ? '#00d4ff' : '#00ff9d';
        context.fillText(chars[Math.floor(Math.random() * chars.length)], index * fontSize, drop * fontSize);
        if (drop * fontSize > canvas.height && Math.random() > 0.975) drops[index] = 0;
        drops[index]++;
      });
    }, 50);
    return () => {
      clearInterval(timer);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <>
    <canvas id="matrix-canvas" ref={canvasRef} />
    <div className="cursor" id="cursor" ref={cursorRef} />
    <div className="cursor-dot" id="cursorDot" ref={dotRef} />
  </>;
}
