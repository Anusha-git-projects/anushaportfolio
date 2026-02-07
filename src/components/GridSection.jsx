import React from 'react';
import Skills from './Skills.jsx';

const GridSection = () => {
  const quickFacts = [
    '5+ Years Experience',
    'Power BI Certified',
    'SQL Expert',
    'Agile Practitioner'
  ];

  return (
    <section style={{ padding: '40px 20px', background: '#f5f5f5', borderRadius: '12px', margin: '40px 0' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Quick Facts</h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px',
        marginBottom: '40px'
      }}>
        {quickFacts.map((fact, idx) => (
          <div key={idx} style={{
            background: '#fff',
            padding: '30px',
            borderRadius: '8px',
            textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            fontWeight: 'bold',
            color: '#667eea'
          }}>
            {fact}
          </div>
        ))}
      </div>
      <Skills />
    </section>
  );
};

export default GridSection;
