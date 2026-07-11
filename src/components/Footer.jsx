import React from 'react';
import { ArrowUp } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer glass-panel">
      <div className="footer-container">
        
        {/* Info */}
        <div className="footer-brand">
          <span className="logo-text">&lt; Shristi Singh /&gt;</span>
          <p className="footer-tagline">ECE + AI Undergraduate | Aspiring ML Engineer</p>
        </div>

        {/* Credits */}
        <div className="footer-credits">
          <p className="footer-copy">
            &copy; {currentYear} Shristi Singh. All rights reserved.
          </p>
          <p className="footer-author">
            Designed & Developed by <span className="author-name">Shristi</span>
          </p>
        </div>

        {/* Scroll Back to Top */}
        <button 
          onClick={scrollToTop} 
          className="scroll-to-top-btn" 
          aria-label="Scroll to top"
          title="Scroll to Top"
        >
          <ArrowUp size={18} />
        </button>

      </div>
    </footer>
  );
}
