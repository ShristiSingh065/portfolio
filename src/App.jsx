import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import particles from "./components/particles";
import CurrentTech from "./components/CurrentTech";
import './App.css';
import CustomCursor from "./components/CustomCursor";
export default function App() {
  const [theme, setTheme] = useState('light');

  // Load theme from localStorage on initial load
  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }

    // Scroll reveal animation setting
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    if (newTheme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  };

  return (
  <div className={`app-wrapper ${theme}-theme`}>
    <div
  style={{
    position: "fixed",
    inset: 0,
    zIndex: -10,
  }}
>
  <particles />
</div>

    <CustomCursor />
    {/* Dynamic Animated Blobs in the Background */}
    <div className="bg-blob-container" aria-hidden="true">
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      <div className="bg-blob blob-3"></div>
    </div>

    {/* Floating Navigation Header */}
    <Navbar theme={theme} toggleTheme={toggleTheme} />

    {/* Main Sections */}
      <main>
        <Hero />
        
        <div className="reveal">
          <About />
        </div>

        <div className="reveal">
          <Skills />
        </div>

        <div className="reveal">
          <Projects />
        </div>

        <div className="reveal">
          <CurrentTech />
        </div>

        <div className="reveal">
          <Education />
        </div>

        <div className="reveal">
          <Certifications />
        </div>

        <div className="reveal">
          <Contact />
        </div>
      </main>

      {/* Footer Credits */}
      <Footer />
    </div>
  );
}
