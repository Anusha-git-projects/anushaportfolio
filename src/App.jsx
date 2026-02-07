import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Projects from './components/Projects';
import Skills from './components/Skills';
import CuriousSection from './components/CuriousSection';
import CarouselSection from './components/CarouselSection';
import ContactForm from './components/ContactForm';
import BankingAppDetail from './components/BankingAppDetail';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(window.location.hash);
    };
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (currentPage === '#/banking-app') return;
    
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('section');
    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, [currentPage]);

  if (currentPage === '#/banking-app') {
    return <BankingAppDetail />;
  }

  return (
    <div className="app-container">
      <Header />
      <Projects />
      <Skills />
      <CuriousSection />
      <CarouselSection />
      <ContactForm />
    </div>
  );
}

export default App;
