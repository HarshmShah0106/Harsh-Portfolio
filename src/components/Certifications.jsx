import React from 'react';

export default function Certifications() {
  return (<>
<section id="certifications">
  <div className="section-inner">
    <div className="section-header reveal">
      <div className="section-tag">// 05. CERTIFICATIONS</div>
      <h2 className="section-title">VERIFIED CREDENTIALS</h2>
      <div className="section-line"></div>
    </div>
    <div className="certs-grid">
      <div className="cert-card reveal">
        <div className="cert-logo cisco">CISCO</div>
        <div className="cert-info">
          <div className="cert-name">CCNA — Networking Basics</div>
          <div className="cert-issuer">CISCO SYSTEMS</div>
        </div>
        <div className="cert-check">✓</div>
      </div>
      <div className="cert-card reveal">
        <div className="cert-logo ibm">IBM</div>
        <div className="cert-info">
          <div className="cert-name">JavaScript Programming Essentials</div>
          <div className="cert-issuer">IBM</div>
        </div>
        <div className="cert-check">✓</div>
      </div>
      <div className="cert-card reveal">
        <div className="cert-logo google">GOOG</div>
        <div className="cert-info">
          <div className="cert-name">Cybersecurity Professional Certificate v.2</div>
          <div className="cert-issuer">GOOGLE</div>
        </div>
        <div className="cert-check">✓</div>
      </div>
      <div className="cert-card reveal">
        <div className="cert-logo bits">BITS</div>
        <div className="cert-info">
          <div className="cert-name">Mastering Computational Problem Solving</div>
          <div className="cert-issuer">BITS PILANI</div>
        </div>
        <div className="cert-check">✓</div>
      </div>
    </div>
  </div>
</section>
  </>);
}
