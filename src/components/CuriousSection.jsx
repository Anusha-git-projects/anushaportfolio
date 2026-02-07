import React, { useRef, useEffect, useState } from 'react';

const fadeText = "Outside work, travelling helps me collect experiences, dance is how I escape routine evenings, and painting keeps my curiosity alive. Modelling has built my confidence, while anchoring hackathons and town halls has made me fall in love with the stage. And not to brag — I've represented my state at the national level and was once part of the National Cadet Corps.";

const CuriousSection = () => {
  const textRef = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!textRef.current) return;
      const rect = textRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        setVisible(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="curious" style={{ padding: '60px 20px', textAlign: 'center', background: '#fafafa', margin: '40px 0', borderRadius: '12px' }}>
      <h2 style={{ marginBottom: '24px', color: '#333' }}>What Makes Me Curious</h2>
      <p
        ref={textRef}
        style={{
          color: visible ? '#222' : '#bbb',
          transition: 'color 1s ease-in-out',
          fontSize: '1.15rem',
          maxWidth: 700,
          margin: '24px auto 32px',
          textAlign: 'center',
          lineHeight: 1.8
        }}
      >
        {fadeText}
      </p>
    </section>
  );
};

export default CuriousSection;
