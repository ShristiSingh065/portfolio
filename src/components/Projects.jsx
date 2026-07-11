import React, { useState } from 'react';
import { ExternalLink, Filter, Code } from 'lucide-react';
import './Projects.css';
import StarBorder from "../components/StarBorder";
const Github = ({ size = 20, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);


export default function Projects() {
  const [filter, setFilter] = useState('all');

  const projectsData = [
    {
      id: 1,
      title: 'Financial Research AI Agent',
      category: 'genai',
      description: 'Developed an AI-powered financial research assistant capable of summarizing financial reports, extracting insights, answering finance-related queries, and generating investment summaries using LLMs.',
      technologies: ['Python', 'LLMs', 'LangChain', 'Streamlit', 'VectorDB'],
      github: 'https://github.com/ShristiSingh065/financial-research-agent',
      demo: 'https://financial-research-agent.streamlit.app',
      gradient: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
      initials: 'FR'
    },
    {
      id: 2,
      title: 'NovelVerse AI & Recommendation Platform',
      category: 'nlp',
      description: 'Built a full-stack reading and book recommendation app integrating Open Library and Google Books APIs. Replaced a TF-IDF baseline with Sentence-BERT embeddings for semantic text matching.',
      technologies: ['React', 'Vite', 'Flask', 'Sentence-BERT', 'REST APIs'],
      github: 'https://github.com/ShristiSingh065/NovelVerse-AI',
      demo: 'https://novelverse-ai.vercel.app',
      gradient: 'linear-gradient(135deg, #0ea5e9 0%, #0d9488 100%)',
      initials: 'NV'
    },
    {
      id: 3,
      title: 'Fake News Detection using Machine Learning',
      category: 'ml',
      description: 'Built a machine learning model to classify articles as real or fake using NLP preprocessing, TF-IDF vectorization, and supervised classification algorithms (DistilBERT + LLM Reasoning).',
      technologies: ['Python', 'DistilBERT', 'Scikit-learn', 'Pandas', 'TF-IDF'],
      github: 'https://github.com/ShristiSingh065/fake-news-detection',
      demo: '#',
      gradient: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
      initials: 'FN'
    },
    {
      id: 4,
      title: 'Credit Card Fraud Detection',
      category: 'ml',
      description: 'Developed an ML pipeline to detect fraudulent credit card transactions on an imbalanced dataset. Performed extensive preprocessing, feature scaling, SMOTE, and measured performance with Precision-Recall and ROC-AUC.',
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
      github: 'https://github.com/ShristiSingh065/credit-card-fraud-detection',
      demo: '#',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      initials: 'FD'
    },
    {
      id: 5,
      title: 'AI Recipe Chef Bot',
      category: 'genai',
      description: 'GenAI-powered chef bot utilizing computer vision to detect ingredients from a refrigerator photo and generate recipe ideas with instructions via LLM APIs.',
      technologies: ['Python', 'Computer Vision', 'LLM APIs', 'PyTorch'],
      github: 'https://github.com/ShristiSingh065/ai-recipe-chef',
      demo: '#',
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      initials: 'RC'
    },
    {
      id: 6,
      title: 'Novel Recommendation System',
      category: 'nlp',
      description: 'Created a book recommendation engine that suggests books using content-based filtering, TF-IDF similarity, and interactive web visualization.',
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit'],
      github: 'https://github.com/ShristiSingh065/novel-recommendation',
      demo: '#',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
      initials: 'RS'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'genai', label: 'Generative AI' },
    { id: 'ml', label: 'Machine Learning' },
    { id: 'nlp', label: 'NLP & Recommendation' }
  ];

  return (
    <section id="projects" className="section">
      <div className="reveal active">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          A showcase of systems and tools I have engineered, ranging from NLP classifiers to generative agent interfaces.
        </p>

        {/* Filter Navigation */}
        <div className="projects-filter-bar glass-panel">
          <Filter size={16} className="filter-bar-icon" />
          <div className="filter-buttons">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`filter-btn ${filter === cat.id ? 'active' : ''}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid grid-3">
          {filteredProjects.map(proj => (
            <StarBorder
            key={proj.id}
            as="article"
            className="project-card glass-panel card-premium"
            color="#7c5cff"
            speed="5s"
            >
              
              {/* Dynamic Gradient SVG Thumbnail (Lighthouse friendly, high visual quality) */}
              <div className="project-thumbnail" style={{ background: proj.gradient }}>
                <div className="thumbnail-overlay">
                  <span className="thumbnail-initials">{proj.initials}</span>
                </div>
                <div className="thumbnail-icon">
                  <Code size={30} color="rgba(255,255,255,0.8)" />
                </div>
              </div>

              {/* Card Body */}
              <div className="project-info">
                <span className="project-category-tag">{proj.category.toUpperCase()}</span>
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-desc">{proj.description}</p>
                
                {/* Tech Badges */}
                <div className="project-tech-badges">
                  {proj.technologies.map((tech, idx) => (
                    <span key={idx} className="project-tech-tag">{tech}</span>
                  ))}
                </div>

                {/* Footer Buttons */}
                <div className="project-links">
                  <a 
                    href={proj.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="project-link-btn github-btn"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                  {proj.demo && proj.demo !== '#' && (
                    <a 
                      href={proj.demo} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="project-link-btn demo-btn"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>

            </StarBorder>
          ))}
        </div>
      </div>
    </section>
  );
}
