import React from 'react';
import { Award, ShieldCheck, ArrowUpRight } from 'lucide-react';
import './Certifications.css';

export default function Certifications() {
  const certs = [
    {
      title: 'Data Analysis Job Simulation',
      issuer: 'British Airways (Forage)',
      date: '2025',
      verified: true,
      skills: ['Data Manipulation', 'Business Insights', 'Python scripting', 'Visual Reporting'],
      link: '#'
    },
    {
      title: 'Virtual Internship / Externship',
      issuer: 'Zetheta Pvt. Limited',
      date: '2026',
      verified: true,
      skills: ['Applied Machine Learning', 'Model Evaluation', 'Data Preprocessing'],
      link: '#'
    }
  ];

  return (
    <section id="certifications" className="section">
      <div className="reveal active">
        <h2 className="section-title">Certifications</h2>
        <p className="section-subtitle">
          Verified academic and professional credentials from industry leaders and specialized bootcamps.
        </p>

        <div className="certs-grid grid-2">
          {certs.map((cert, idx) => (
            <div key={idx} className={`cert-card glass-panel card-premium ${!cert.verified ? 'upcoming' : ''}`}>
              <div className="cert-header">
                <div className="cert-icon-box">
                  {cert.verified ? (
                    <ShieldCheck size={28} className="cert-verified-icon" />
                  ) : (
                    <Award size={28} className="cert-upcoming-icon" />
                  )}
                </div>
                
                <div className="cert-title-info">
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                </div>

                <div className="cert-status-badge">
                  {cert.verified ? 'VERIFIED' : 'UPCOMING'}
                </div>
              </div>

              <div className="cert-body">
                <div className="cert-date-info">
                  <span className="cert-date-label">Date Completed:</span>
                  <span className="cert-date-val">{cert.date}</span>
                </div>

                <div className="cert-skills">
                  {cert.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="cert-skill-tag">{skill}</span>
                  ))}
                </div>
              </div>

              {cert.verified && (
                <div className="cert-footer">
                  <a href={cert.link} className="cert-link-btn">
                    View Certificate
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
