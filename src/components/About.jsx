import React from 'react';

export default function About() {
  return (<>
<section id="about">
  <div className="section-inner">
    <div className="section-header reveal">
      <div className="section-tag">// 01. ABOUT</div>
      <h2 className="section-title">WHO AM I?</h2>
      <div className="section-line"></div>
    </div>
    <div className="about-grid">
      <div className="about-text reveal">
        <p>I'm a Cyber Security enthusiast and Software Developer pursuing B.Tech in Information Technology at CHARUSAT. I bring a unique blend of security thinking and development prowess — I don't just build systems, I build <em>secure</em> systems.</p>
        <p>From developing an Intern Management System that cut hiring processing time by 70%, to leading a national-level hackathon team building an LSTM-powered sign language translator — I thrive in high-stakes, innovative environments.</p>
        <p>My focus areas include SOC analysis, vulnerability assessment, Python automation, and full-stack web development. I'm driven by the challenge of making technology both smarter and safer.</p>
        <div className="about-stats">
          <div className="stat-card reveal">
            <div className="stat-num">70%</div>
            <div className="stat-label">PROCESS TIME REDUCED</div>
          </div>
          <div className="stat-card reveal">
            <div className="stat-num">9.35</div>
            <div className="stat-label">DIPLOMA CGPA</div>
          </div>
          <div className="stat-card reveal">
            <div className="stat-num">5+</div>
            <div className="stat-label">MAJOR PROJECTS</div>
          </div>
          <div className="stat-card reveal">
            <div className="stat-num">4</div>
            <div className="stat-label">CERTIFICATIONS</div>
          </div>
        </div>
      </div>
      <div className="about-info reveal">
        <div className="info-row">
          <div className="info-icon">📧</div>
          <div className="info-content">
            <span className="info-label">EMAIL</span>
            <span className="info-val"><a href="mailto:harshmshah0106@gmail.com">harshmshah0106@gmail.com</a></span>
          </div>
        </div>
        <div className="info-row">
          <div className="info-icon">📞</div>
          <div className="info-content">
            <span className="info-label">PHONE</span>
            <span className="info-val">+91-6353964098</span>
          </div>
        </div>
        <div className="info-row">
          <div className="info-icon">🎓</div>
          <div className="info-content">
            <span className="info-label">UNIVERSITY</span>
            <span className="info-val">CHARUSAT — B.Tech IT (2025–Present)</span>
          </div>
        </div>
        <div className="info-row">
          <div className="info-icon">🏅</div>
          <div className="info-content">
            <span className="info-label">DIPLOMA</span>
            <span className="info-val">Parul University — CE (CGPA 9.35)</span>
          </div>
        </div>
        <div className="info-row">
          <div className="info-icon">💼</div>
          <div className="info-content">
            <span className="info-label">LINKEDIN</span>
            <span className="info-val"><a href="https://linkedin.com/in/harsh-shah-86003829b" target="_blank" rel="noopener noreferrer">linkedin.com/in/harsh-shah-86003829b</a></span>
          </div>
        </div>
        <div className="info-row">
          <div className="info-icon">🐙</div>
          <div className="info-content">
            <span className="info-label">GITHUB</span>
            <span className="info-val"><a href="https://github.com/HarshmShah0106" target="_blank" rel="noopener noreferrer">github.com/HarshmShah0106</a></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
  </>);
}
