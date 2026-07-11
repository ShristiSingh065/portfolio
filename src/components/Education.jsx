import React from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import './Education.css';

export default function Education() {
  const educationData = [
    {
      degree: 'Bachelor of Technology (B.Tech)',
      field: 'Electronics & Communication Engineering (with Artificial Intelligence)',
      institution: 'Indira Gandhi Delhi Technical University for Women (IGDTUW)',
      location: 'New Delhi, India',
      duration: '2024 — 2028',
      status: 'Current Undergraduate Student',
    }
  ];

  const experienceData = [
    {
      role: 'Research Summer Intern (AI/ML)',
      organization: 'IGDTUW',
      duration: 'June 2026 — August 2026',
      details: [
        'Conducted research in generative networks, Graph Neural Networks (GNNs), and LLM reasoning pipelines.',
        'Explored embeddings-based Sentence-BERT matching algorithms for production NLP platforms.'
      ]
    },
    {
      role: 'Gen-AI & Prompt Engineering Intern',
      organization: 'IGDTUW',
      duration: 'June 2025 — August 2025',
      details: [
        'Developed interactive prototypes utilizing Prompt Engineering techniques and API orchestration.',
        'Engineered LLM pipelines for automation of text extraction, summarization, and query response.'
      ]
    }
  ];

  return (
    <section id="education" className="section">
      <div className="reveal active">
        <h2 className="section-title">Education & Experience</h2>
        <p className="section-subtitle">
          My academic foundation and hands-on research internships in AI and Machine Learning.
        </p>

        <div className="edu-exp-grid grid-2">
          {/* Education Timeline */}
          <div className="edu-column">
            <div className="column-title-wrapper">
              <GraduationCap size={24} className="column-icon-blue" />
              <h3>Education</h3>
            </div>
            
            <div className="timeline-container">
              {educationData.map((edu, idx) => (
                <div key={idx} className="timeline-item glass-panel card-premium">
                  <div className="timeline-badge-status">{edu.status}</div>
                  <h4 className="timeline-item-title">{edu.degree}</h4>
                  <h5 className="timeline-item-subtitle">{edu.field}</h5>
                  <p className="timeline-institution">{edu.institution}</p>
                  
                  <div className="timeline-meta">
                    <span className="meta-item">
                      <Calendar size={14} />
                      {edu.duration}
                    </span>
                    <span className="meta-item">
                      <MapPin size={14} />
                      {edu.location}
                    </span>
                  </div>

                
                </div>
              ))}
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="exp-column">
            <div className="column-title-wrapper">
              <Award size={24} className="column-icon-green" />
              <h3>Internships & Research</h3>
            </div>

            <div className="timeline-container">
              {experienceData.map((exp, idx) => (
                <div key={idx} className="timeline-item glass-panel card-premium">
                  <h4 className="timeline-item-title">{exp.role}</h4>
                  <h5 className="timeline-item-subtitle">{exp.organization}</h5>
                  
                  <div className="timeline-meta">
                    <span className="meta-item">
                      <Calendar size={14} />
                      {exp.duration}
                    </span>
                    <span className="meta-item">
                      <MapPin size={14} />
                      {exp.location}
                    </span>
                  </div>

                  <ul className="timeline-details-list">
                    {exp.details.map((detail, dIdx) => (
                      <li key={dIdx}>{detail}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
