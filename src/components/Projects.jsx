import React from 'react';

export default function Projects() {
  return (<>
<section id="projects">
  <div className="section-inner">
    <div className="section-header reveal">
      <div className="section-tag">// 04. PROJECTS</div>
      <h2 className="section-title">DEPLOYED SYSTEMS</h2>
      <div className="section-line"></div>
    </div>
    <div className="projects-grid">
      <div className="project-card reveal">
        <div className="project-id">// PROJECT-001</div>
        <div className="project-name">3D Facial Recognition Powered by 2D Cameras</div>
        <div className="project-desc">Cutting-edge 3D facial recognition system using advanced depth estimation algorithms to transform 2D images into highly accurate 3D face representations, providing enhanced security and UX.</div>
        <div className="project-tags">
          <span className="ptag">Python</span>
          <span className="ptag">Depth Estimation</span>
          <span className="ptag">Computer Vision</span>
          <span className="ptag">Security</span>
        </div>
      </div>
      <div className="project-card reveal">
        <div className="project-id">// PROJECT-002</div>
        <div className="project-name">UPI Sound Box Security Simulation</div>
        <div className="project-desc">Simulated UPI Sound Box to study communication protocols and transactional flows. Identified security vulnerabilities (audio spoofing, replay attacks) and implemented countermeasures including cryptographic tokens and anomaly detection.</div>
        <div className="project-tags">
          <span className="ptag">Python</span>
          <span className="ptag">Socket Programming</span>
          <span className="ptag">Audio Processing</span>
          <span className="ptag">Cryptography</span>
        </div>
      </div>
      <div className="project-card reveal">
        <div className="project-id">// PROJECT-003</div>
        <div className="project-name">Backend Security Enhancements</div>
        <div className="project-desc">Implemented a secure login system using SHA-512 hashing with a 3-round salting mechanism to protect user passwords, storing the final secure hash in the database — hardened against common attack vectors.</div>
        <div className="project-tags">
          <span className="ptag">SHA-512</span>
          <span className="ptag">Salting</span>
          <span className="ptag">Auth Security</span>
          <span className="ptag">Database</span>
        </div>
      </div>
      <div className="project-card reveal">
        <div className="project-id">// PROJECT-004</div>
        <div className="project-name">Seismic Guard — Natural Calamity App</div>
        <div className="project-desc">Robust mobile application providing early alerts during natural calamities. Integrates real-time data feeds and location-based services to detect and notify users about potential threats for timely evacuation.</div>
        <div className="project-tags">
          <span className="ptag">Android Studio</span>
          <span className="ptag">Java</span>
          <span className="ptag">Real-time APIs</span>
          <span className="ptag">Location Services</span>
        </div>
      </div>
      <div className="project-card reveal">
        <div className="project-id">// PROJECT-005</div>
        <div className="project-name">Skill Edge — IMDB of Online Courses</div>
        <div className="project-desc">User-friendly website with sophisticated sorting and filtering mechanisms to curate the best online courses from diverse platforms, enhancing user accessibility and informed choice-making.</div>
        <div className="project-tags">
          <span className="ptag">HTML/CSS</span>
          <span className="ptag">JavaScript</span>
          <span className="ptag">Bootstrap</span>
          <span className="ptag">Full Stack</span>
        </div>
      </div>
      <div className="project-card reveal">
        <div className="project-id">// PROJECT-006</div>
        <div className="project-name">Sign Language Translator (SIH 2024)</div>
        <div className="project-desc">LSTM-based action prediction model trained to estimate and predict Sign Language gestures and translate them to English and regional languages in real-time. Led team to national Runner-Up at Smart India Hackathon.</div>
        <div className="project-tags">
          <span className="ptag">LSTM</span>
          <span className="ptag">Python</span>
          <span className="ptag">ML / AI</span>
          <span className="ptag">NLP</span>
        </div>
      </div>
    </div>
  </div>
</section>
  </>);
}
