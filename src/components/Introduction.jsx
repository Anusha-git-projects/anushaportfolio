import React from 'react';
import AnimatedIntro from './AnimatedIntro.jsx';

const Introduction = () => (
  <section id="about" style={{ 
    display: 'flex', 
    alignItems: 'center', 
    gap: '60px',
    flexWrap: 'wrap'
  }}>
    <div style={{ flex: 1, minWidth: '300px' }}>
      <div style={{ marginBottom: '30px' }}>
        <span style={{
          display: 'inline-block',
          padding: '6px 16px',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          color: '#fff',
          borderRadius: '20px',
          fontSize: '0.85rem',
          fontWeight: 600,
          marginBottom: '20px'
        }}>About Me</span>
      </div>
      <AnimatedIntro />
      <div style={{ marginTop: '30px', lineHeight: 1.8, color: '#555' }}>
        <p style={{ marginBottom: '20px', fontSize: '1.05rem' }}>
          With over 5 years of experience in business analysis and data visualization, 
          I specialize in transforming complex datasets into compelling stories that drive strategic decisions.
        </p>
        <p style={{ fontSize: '1.05rem' }}>
          My expertise spans across stakeholder management, requirement gathering, and creating 
          interactive dashboards that empower teams to make data-driven decisions.
        </p>
      </div>
      <div style={{ 
        display: 'flex', 
        gap: '15px', 
        marginTop: '40px',
        flexWrap: 'wrap'
      }}>
        {[
          { icon: '📊', text: '100+ Dashboards', color: '#667eea' },
          { icon: '🎯', text: '50+ Projects', color: '#764ba2' },
          { icon: '👥', text: '20+ Clients', color: '#f093fb' }
        ].map((stat, idx) => (
          <div key={idx} style={{
            flex: 1,
            minWidth: '140px',
            padding: '20px',
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            borderRadius: '15px',
            textAlign: 'center',
            transition: 'transform 0.3s ease',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>{stat.icon}</div>
            <div style={{ fontWeight: 600, color: stat.color }}>{stat.text}</div>
          </div>
        ))}
      </div>
    </div>
    <div style={{ 
      flex: 1, 
      minWidth: '300px',
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '450px',
        height: '500px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '30px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(102, 126, 234, 0.4)'
      }}>
        <div style={{
          position: 'absolute',
          width: '200%',
          height: '200%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
          animation: 'float 20s linear infinite'
        }}></div>
        <div style={{
          color: '#fff',
          fontSize: '1.2rem',
          textAlign: 'center',
          padding: '40px',
          zIndex: 1
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>💼</div>
          <div style={{ fontWeight: 600, fontSize: '1.3rem', marginBottom: '15px' }}>Professional Portfolio</div>
          <div style={{ opacity: 0.9, lineHeight: 1.6 }}>Dedicated to excellence in data analytics and business intelligence</div>
        </div>
      </div>
    </div>
    <style>{`
      @keyframes float {
        0% { transform: translate(0, 0); }
        100% { transform: translate(-50px, -50px); }
      }
    `}</style>
  </section>
);

export default Introduction;
