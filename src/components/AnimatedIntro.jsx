import React, { useState, useEffect } from 'react';
import './AnimatedIntro.css';

const AnimatedIntro = () => {
  const [text, setText] = useState('');
  const fullText = "Hello! I'm Anusha";
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="animated-intro">
      <h2 style={{
        fontSize: '3rem',
        fontWeight: 700,
        marginBottom: '20px',
        fontFamily: '\'Playfair Display\', serif',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        {text}<span className="cursor">|</span>
      </h2>
      <p style={{
        fontSize: '1.15rem',
        lineHeight: 1.8,
        color: '#555',
        marginTop: '20px'
      }}>
        A passionate <strong style={{ color: '#667eea' }}>Business Analyst</strong> with expertise in 
        <strong style={{ color: '#764ba2' }}> data visualization</strong>, 
        stakeholder management, and driving business solutions through data-driven insights.
      </p>
    </div>
  );
};

export default AnimatedIntro;
