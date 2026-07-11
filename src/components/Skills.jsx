import React, { useState } from 'react';
import { Code, Brain, BarChart, Settings, Check } from 'lucide-react';
import './Skills.css';
import "./StarBorder.css";
export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const skillsData = [
    {
      category: 'Programming',
      icon: <Code size={20} className="category-icon icon-blue" />,
      skills: [
        { name: 'Python',  desc: 'SOTA ML models, data wrangling, Flask, scripting' },
        { name: 'SQL',  desc: 'Complex querying, joins, index optimizations' },
        { name: 'HTML5',  desc: 'Semantic layouts, standard structure' },
        { name: 'CSS3',  desc: 'Responsive grids, Flexbox, transitions' },
        { name: 'JavaScript',  desc: 'React integration, dynamic UIs' },
        { name: 'C++',  desc: 'OOP, STL, algorithms' },

      ]
    },
    {
      category: 'Machine Learning & DL',
      icon: <Brain size={20} className="category-icon icon-green" />,
      skills: [
        { name: 'Scikit-learn', level: 'Expert', desc: 'Supervised classification, regression, clustering' },
        { name: 'Pandas', level: 'Expert', desc: 'Data cleaning, feature manipulation, aggregation' },
        { name: 'NumPy', level: 'Expert', desc: 'Vectorized math, array operations, linear algebra' },
        { name: 'Matplotlib', level: 'Advanced', desc: 'Exploratory data visualization, custom plotting' },
        { name: 'PyTorch', level: 'Advanced', desc: 'Neural network training, model architectures' },
        { name: 'Sentence-BERT', level: 'Advanced', desc: 'Semantic search, text embeddings matching' }
      ]
    },
    {
      category: 'Data Analytics',
      icon: <BarChart size={20} className="category-icon icon-pink" />,
      skills: [
        { name: 'Excel', level: 'Advanced', desc: 'VLOOKUPs, pivot tables, data visualization' },
        { name: 'Power BI', level: 'Advanced', desc: 'Interactive dashboards, DAX queries, ETL' },
        { name: 'Tableau', level: 'Intermediate', desc: 'Visual analytics, reports, storyboards' },
      ]
    },
    {
      category: 'Tools & Ecosystem',
      icon: <Settings size={20} className="category-icon icon-purple" />,
      skills: [
        { name: 'Git', level: 'Advanced', desc: 'Version control, branch management, merge resolution' },
        { name: 'GitHub', level: 'Advanced', desc: 'Collaborative development, PRs, GH Pages deployment' },
        { name: 'VS Code', level: 'Expert', desc: 'Primary IDE, debugging, extension configuration' },
        { name: 'Jupyter Notebook', level: 'Expert', desc: 'Exploratory analysis, pipeline prototyping' },
        { name: 'LangChain', level: 'Intermediate', desc: 'LLM orchestrations, RAG pipelines' },
        { name: 'Streamlit', level: 'Advanced', desc: 'Interactive web UI prototyping for ML models' }
      ]
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="reveal active">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">
          A collection of languages, frameworks, and tools I use to analyze data, train models, and build intelligent apps.
        </p>

        <div className="skills-grid">
          {skillsData.map((cat, catIdx) => (
            <div key={catIdx} className="skills-category-card glass-panel card-premium">
              <div className="category-header">
                {cat.icon}
                <h3>{cat.category}</h3>
              </div>
              
              <div className="skills-badges-container">
                {cat.skills.map((skill, skillIdx) => {
                  const isHovered = hoveredSkill === `${catIdx}-${skillIdx}`;
                  return (
                    <div
                      key={skillIdx}
                      className={`skill-badge-wrapper ${isHovered ? 'active' : ''}`}
                      onMouseEnter={() => setHoveredSkill(`${catIdx}-${skillIdx}`)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <div className="skill-badge">
                        <Check size={12} className="check-icon" />
                        <span>{skill.name}</span>
                      </div>
                      
                      {/* Tooltip on hover */}
                      <div className="skill-tooltip glass-panel">
                        <div className="tooltip-header">
                          <span className="tooltip-name">{skill.name}</span>
                          <span className="tooltip-level">{skill.level}</span>
                        </div>
                        <p className="tooltip-desc">{skill.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
