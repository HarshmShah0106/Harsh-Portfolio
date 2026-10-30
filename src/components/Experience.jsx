import React from 'react';

export default function Experience() {
  return (<>
<section id="experience">
  <div className="section-inner">
    <div className="section-header reveal">
      <div className="section-tag">// 03. EXPERIENCE</div>
      <h2 className="section-title">MISSION LOG</h2>
      <div className="section-line"></div>
    </div>
    <div className="timeline">
      <div className="timeline-item reveal">
        <div className="tl-date">// 05/2024 — 07/2024</div>
        <div className="tl-title">SOFTWARE DEVELOPMENT INTERN</div>
        <div className="tl-org">⬡ Linde Engineering India</div>
        <div className="tl-card">
          <ul>
            <li>Designed and developed a fully automated Intern Management System (IMS) using Microsoft Power Platform to streamline recruitment and onboarding workflows.</li>
            <li>Automated end-to-end hiring for summer interns, trainees, and Junior L1 roles, reducing manual intervention significantly.</li>
            <li>Improved hiring process efficiency by <strong>reducing processing time by ~70%</strong> through workflow and system optimization.</li>
            <li>Collaborated with Department Heads and HR managers to implement scalable, user-friendly solutions aligned with organizational needs.</li>
          </ul>
        </div>
      </div>
      <div className="timeline-item reveal">
        <div className="tl-date">// 2024</div>
        <div className="tl-title">PROJECT LEAD <span className="badge">🥈 RUNNER-UP</span></div>
        <div className="tl-org">⬡ Smart India Hackathon 2024 — National Level</div>
        <div className="tl-card blue">
          <ul>
            <li>Created an Action Prediction model based on LSTM architecture to recognize and translate Sign Language into English and regional languages.</li>
            <li>Trained and fine-tuned the model for real-time sign estimation with high accuracy.</li>
            <li>Led a cross-functional team to design, develop, and present the solution at the national level — achieving Runner-Up position.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>
  </>);
}
