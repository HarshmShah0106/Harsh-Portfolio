import React from 'react';
import { Uptime } from './LiveText.jsx';

export default function Contact() {
  return (<>
<section id="contact">
  <div className="section-inner">
    <div className="section-header reveal">
      <div className="section-tag">// 06. CONTACT</div>
      <h2 className="section-title">ESTABLISH CONNECTION</h2>
      <div className="section-line"></div>
    </div>
    <div className="contact-grid">
      <div className="contact-left reveal">
        <p>Open to internships, full-time roles, and collaboration on cybersecurity or development projects. If you're looking for someone who bridges security and software — let's talk.</p>
        <div className="contact-links">
          <a className="contact-link" href="mailto:harshmshah0106@gmail.com">
            <span className="cl-icon">📧</span>
            <span><span className="cl-label">EMAIL</span><span className="cl-val">harshmshah0106@gmail.com</span></span>
            <span className="cl-arrow">→</span>
          </a>
          <a className="contact-link" href="tel:+916353964098">
            <span className="cl-icon">📞</span>
            <span><span className="cl-label">PHONE</span><span className="cl-val">+91-6353964098</span></span>
            <span className="cl-arrow">→</span>
          </a>
          <a className="contact-link" href="https://linkedin.com/in/harsh-shah-86003829b" target="_blank" rel="noopener noreferrer">
            <span className="cl-icon">💼</span>
            <span><span className="cl-label">LINKEDIN</span><span className="cl-val">harsh-shah-86003829b</span></span>
            <span className="cl-arrow">→</span>
          </a>
          <a className="contact-link" href="https://github.com/HarshmShah0106" target="_blank" rel="noopener noreferrer">
            <span className="cl-icon">🐙</span>
            <span><span className="cl-label">GITHUB</span><span className="cl-val">HarshmShah0106</span></span>
            <span className="cl-arrow">→</span>
          </a>
        </div>
      </div>
      <div className="status-panel reveal">
        <div className="status-item">
          <div className="status-dot"></div>
          <span className="status-label">AVAILABILITY</span>
          <span className="status-value">Open to Opportunities</span>
        </div>
        <div className="status-item">
          <div className="status-dot yellow"></div>
          <span className="status-label">CURRENT STUDY</span>
          <span className="status-value">B.Tech IT @ CHARUSAT</span>
        </div>
        <div className="status-item">
          <div className="status-dot"></div>
          <span className="status-label">FOCUS AREA</span>
          <span className="status-value">Cyber Security + Dev</span>
        </div>
        <div className="status-item">
          <div className="status-dot"></div>
          <span className="status-label">LOCATION</span>
          <span className="status-value">Gujarat, India</span>
        </div>
        <div className="status-item">
          <div className="status-dot yellow"></div>
          <span className="status-label">RESPONSE TIME</span>
          <span className="status-value">&lt; 24 Hours</span>
        </div>
        <div style={{"marginTop": "1.5rem", "paddingTop": "1.5rem", "borderTop": "1px solid var(--border)"}}>
          <div style={{"fontFamily": "'Share Tech Mono',monospace", "fontSize": "0.65rem", "color": "var(--text-dim)", "letterSpacing": "2px", "marginBottom": "0.5rem"}}>// SYSTEM UPTIME</div>
          <Uptime style={{"fontFamily": "'Orbitron',monospace", "fontSize": "1.6rem", "fontWeight": "700", "color": "var(--neon)", "textShadow": "var(--glow)"}} />
        </div>
      </div>
    </div>
  </div>
</section>
  </>);
}
