import React from 'react';
import { useEffect, useState } from 'react';

const phrases = ['Cyber Security Analyst', 'Full-Stack Developer', 'SOC Analyst', 'Python Developer', 'Security Researcher'];

export function Typewriter() {
  const [text, setText] = useState('');
  useEffect(() => {
    let phrase = 0, count = 0, deleting = false, timer;
    function tick() {
      const current = phrases[phrase];
      setText(current.slice(0, count));
      let delay = deleting ? 50 : 90;
      if (!deleting && count === current.length) {
        deleting = true;
        delay = 1500;
      } else if (deleting && count === 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
      } else {
        count += deleting ? -1 : 1;
      }
      timer = setTimeout(tick, delay);
    }
    tick();
    return () => clearTimeout(timer);
  }, []);
  return <span id="type-text">{text}</span>;
}

export function Uptime({ style }) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(timer);
  }, []);
  const time = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map(value => String(value).padStart(2, '0')).join(':');
  return <div style={style} id="uptime-clock">{time}</div>;
}
