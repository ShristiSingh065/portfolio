import React from 'react';
import { User, Terminal, Award, BookOpen } from 'lucide-react';
import './About.css';

export default function About() {
  const quickFacts = [
    {
      icon: <Terminal size={24} className="fact-icon-blue" />,
      label: 'Focus Areas',
      value: 'Generative AI, NLP, Graph Networks, Machine Learning',
    },
    {
      icon: <BookOpen size={24} className="fact-icon-green" />,
      label: 'Education',
      value: 'B.Tech ECE (Artificial Intelligence Spl.), IGDTUW',
    },
    {
      icon: <Award size={24} className="fact-icon-pink" />,
      label: 'Interests',
      value: 'Data Mining, LLM Research Agents, Predictive Modeling',
    },
  ];

  return (
    <section id="about" className="section">
      <div className="reveal active">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Bridging the gap between electronics engineering, data science, and intelligent software systems.
        </p>

        <div className="about-grid grid-2">
          {/* Professional Narrative */}
          <div className="about-narrative glass-panel">
            <div className="narrative-header">
              <User size={24} className="narrative-icon" />
              <h3>Who I Am</h3>
            </div>
            <div className="narrative-body">
              <p>
                I am an undergraduate engineering student at <strong>Indira Gandhi Delhi Technical University for Women (IGDTUW)</strong>, pursuing a Bachelor of Technology in Electronics & Communication Engineering with a specialization in <strong>Artificial Intelligence</strong>.
              </p>
              <p>
                My technical passion lies at the intersection of AI, Machine Learning, Data Analytics, and Python development. I love taking complex, messy datasets and transforming them into actionable, data-driven decisions, or building end-to-end intelligent agentic systems using LLMs and modern AI APIs.
              </p>
            </div>
          </div>

          {/* Quick Facts & Interactive Profile Info */}
          <div className="about-facts-container">
            <div className="facts-list">
              {quickFacts.map((fact, index) => (
                <div key={index} className="fact-card glass-panel card-premium">
                  <div className="fact-icon-wrapper">
                    {fact.icon}
                  </div>
                  <div className="fact-content">
                    <h4>{fact.label}</h4>
                    <p>{fact.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Micro-profile display */}
            <div className="profile-highlights glass-panel">
              <div className="profile-badge">
                <span className="pulse-dot"></span>
                Open for Summer Internships & Grad Roles (2028)
              </div>
              <div className="profile-info-grid">
                <div className="info-item">
                  <span className="info-label">Email:</span>
                  <span className="info-value"><a href="mailto:mahak.0655@gmail.com">mahak.0655@gmail.com</a></span>
                </div>
                <div className="info-item">
                  <span className="info-label">GitHub:</span>
                  <span className="info-value"><a href="https://github.com/ShristiSingh065" target="_blank" rel="noopener noreferrer">ShristiSingh065</a></span>
                </div>
                <div className="info-item">
                  <span className="info-label">LeetCode:</span>
                  <span className="info-value"><a href="https://leetcode.com/u/Shristibot" target="_blank" rel="noopener noreferrer">Shristibot</a></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
