import React from 'react';
import { Typewriter } from './LiveText.jsx';

export default function Hero() {
  return (<>
<section id="hero">
  <div className="hero-grid">
    <div className="hero-left">
      <div className="hero-tag">INITIALIZING PROFILE...</div>
      <h1 className="hero-name">
        <span className="glitch" data-text="HARSH">HARSH</span><br />
        <span className="glitch" data-text="SHAH">SHAH</span>
      </h1>
      <div className="hero-subtitle">
        <Typewriter /><span className="type-cursor"></span>
      </div>
      <p className="hero-desc">
        A motivated Cyber Security enthusiast & Software Developer with hands-on experience in Python, SOC analysis, and full-stack development. Built to solve complex problems at the intersection of security and software.
      </p>
      <div className="hero-actions">
        <a href="#contact" className="btn btn-primary">GET IN TOUCH</a>
        <a href="#projects" className="btn btn-outline">VIEW PROJECTS</a>
      </div>
    </div>
    <div className="hero-right">
      <div className="hero-terminal">
        <div className="terminal-bar">
          <div className="terminal-dot" style={{"background": "#ff5f56"}}></div>
          <div className="terminal-dot" style={{"background": "#ffbd2e"}}></div>
          <div className="terminal-dot" style={{"background": "#27c93f"}}></div>
          <span className="terminal-title">harsh@kali:~$ whoami</span>
        </div>
        <div className="terminal-body">
          <div className="t-line"><span className="t-prompt">$</span><span className="t-cmd"> cat profile.json</span></div>
          <div className="t-line">&nbsp;</div>
          <div className="t-line"><span className="t-comment">{"{"}</span></div>
          <div className="t-line">&nbsp;&nbsp;<span className="t-key">"name"</span>: <span className="t-str">"Harsh Shah"</span>,</div>
          <div className="t-line">&nbsp;&nbsp;<span className="t-key">"role"</span>: <span className="t-str">"Cyber Security + Dev"</span>,</div>
          <div className="t-line">&nbsp;&nbsp;<span className="t-key">"university"</span>: <span className="t-str">"CHARUSAT"</span>,</div>
          <div className="t-line">&nbsp;&nbsp;<span className="t-key">"gpa"</span>: <span className="t-val">9.35</span>,</div>
          <div className="t-line">&nbsp;&nbsp;<span className="t-key">"status"</span>: <span className="t-str" style={{"color": "var(--neon)"}}>"open_to_work"</span>,</div>
          <div className="t-line">&nbsp;&nbsp;<span className="t-key">"skills"</span>: [</div>
          <div className="t-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="t-str">"Python"</span>, <span className="t-str">"SOC Analysis"</span>,</div>
          <div className="t-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="t-str">"Full-Stack Dev"</span>,</div>
          <div className="t-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="t-str">"Network Security"</span></div>
          <div className="t-line">&nbsp;&nbsp;],</div>
          <div className="t-line">&nbsp;&nbsp;<span className="t-key">"hackathon"</span>: <span className="t-str">"SIH 2024 Runner-Up"</span></div>
          <div className="t-line"><span className="t-comment">{"}"}</span></div>
          <div className="t-line">&nbsp;</div>
          <div className="t-line"><span className="t-prompt">$</span><span className="t-cmd"> <span className="type-cursor" style={{"display": "inline-block"}}></span></span></div>
        </div>
      </div>
    </div>
  </div>
</section>
  </>);
}
