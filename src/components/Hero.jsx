import React from 'react';
import { ArrowRight, Download, Send, BrainCircuit, BarChart3, GraduationCap } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const handleScrollTo = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = 80;
      window.scrollTo({
        top: el.offsetTop - offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-content reveal active">
        {/* Floating AI/ML badges */}
        <div className="hero-badge-container">
          <span className="hero-tag-badge glass-panel">
            <BrainCircuit size={16} className="badge-icon-primary" />
            Machine Learning
          </span>
          <span className="hero-tag-badge glass-panel">
            <BarChart3 size={16} className="badge-icon-secondary" />
            Data Analytics
          </span>
          <span className="hero-tag-badge glass-panel">
            <GraduationCap size={16} className="badge-icon-accent" />
            ECE + AI Undergrad
          </span>
        </div>

        {/* Hero Title */}
        <h1 className="hero-title">
          Hi, I am <span className="gradient-text">Shristi Singh</span>
        </h1>
       

        {/* Short Introduction */}
        <p className="hero-description">
          Passionate about Artificial Intelligence, Machine Learning, Data Analytics, and building intelligent applications that solve real-world problems.
        </p>

        {/* Action Buttons */}
        <div className="hero-actions">
          <button 
            onClick={() => handleScrollTo('projects')} 
            className="btn btn-primary"
          >
            View Projects
            <ArrowRight size={18} />
          </button>
          
          <a 
            href="/resume.pdf" 
            download="Shristi_Singh_Resume.pdf" 
            className="btn btn-secondary"
          >
            Download Resume
            <Download size={18} />
          </a>

          <button 
            onClick={() => handleScrollTo('contact')} 
            className="btn btn-outline"
          >
            Contact Me
            <Send size={18} />
          </button>
        </div>
      </div>

      {/* Decorative Interactive UI mockups for data/ML */}
      <div className="hero-graphics">
        <div className="graphics-glass-card glass-panel">
          <div className="card-header-dots">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>
          <div className="card-code-block">
            <span className="code-line-key">import</span> torch<br />
            <span className="code-line-key">import</span> sentence_bert <span className="code-line-comment"># Semantic embeddings</span><br />
            <br />
            model = sentence_bert.Model(<span className="code-line-str">'sentence-transformers/all-MiniLM-L6-v2'</span>)<br />
            embeddings = model.encode(news_articles)<br />
            <br />
            <span className="code-line-key">print</span>(<span className="code-line-str">{'f"Embeddings shape: {embeddings.shape}"'}</span>)<br />            <span className="code-line-comment">&gt;&gt; Embeddings shape: [1000, 384]</span>
          </div>
        </div>
        <div className="graphics-mini-stats glass-panel">
          <div className="mini-stats-label">Model Accuracy</div>
          <div className="mini-stats-value">98.4%</div>
          <div className="mini-stats-chart">
            <span className="bar" style={{ height: '40%' }}></span>
            <span className="bar" style={{ height: '60%' }}></span>
            <span className="bar" style={{ height: '55%' }}></span>
            <span className="bar" style={{ height: '80%' }}></span>
            <span className="bar active" style={{ height: '98%' }}></span>
          </div>
        </div>
      </div>
    </section>
  );
}
