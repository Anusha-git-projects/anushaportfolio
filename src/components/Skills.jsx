import React, { useState } from 'react';

const skillsData = [
  { name: 'Business Analysis', level: 95, icon: '📊' },
  { name: 'Data Visualization', level: 90, icon: '📈' },
  { name: 'SQL', level: 88, icon: '🗄️' },
  { name: 'Python', level: 85, icon: '🐍' },
  { name: 'Power BI', level: 92, icon: '⚡' },
  { name: 'Databricks', level: 85, icon: '🔷' },
  { name: 'Azure', level: 80, icon: '☁️' },
  { name: 'DevOps', level: 65, icon: '🔄' },
  { name: 'Tableau', level: 60, icon: '📉' },
  { name: 'Stakeholder Management', level: 93, icon: '🤝' }
];

const achievements = [
  { name: '1st Prize in ISTE National Convention & 2nd prize in International conference on electronics and computer exigencies', detail: 'Published research paper on E-Health Card', icon: '🏆' },
  { name: 'Played for State Throwball Championship', detail: 'Represented state at national level', icon: '🏐' },
  { name: 'Modelling, Anchoring', detail: 'Anchoring hackathons and town halls', icon: '🎤' }
];

const courses = [
  { name: 'Stakeholder Management & Business Growth', provider: 'LinkedIn', icon: '💼' },
  { name: 'Microsoft Business Analysis Fundamentals', provider: 'Microsoft', icon: '📊' },
  { name: 'Brand Management: Align Business, Brands & Behavior', provider: 'University of London', icon: '🎓' }
];

const Skills = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section id="skills" style={{ padding: '80px 60px' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ marginBottom: '15px' }}>Skills & Certifications</h2>
        <p style={{ color: '#666', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          A blend of technical expertise and soft skills that drive success
        </p>
      </div>
      
      <div style={{ 
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '50px'
      }}>
        <div>
          <h3 style={{ 
            color: '#333', 
            marginBottom: '30px',
            fontSize: '1.5rem',
            fontWeight: 600
          }}>Technical Skills</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            {skillsData.map((skill, idx) => (
              <div 
                key={idx}
                onMouseEnter={() => setHoveredSkill(idx)}
                onMouseLeave={() => setHoveredSkill(null)}
              >
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  marginBottom: '10px',
                  alignItems: 'center'
                }}>
                  <span style={{ 
                    fontWeight: 500,
                    color: '#333',
                    fontSize: '1rem'
                  }}>
                    <span style={{ marginRight: '8px' }}>{skill.icon}</span>
                    {skill.name}
                  </span>
                  <span style={{ 
                    fontWeight: 600,
                    color: '#667eea',
                    fontSize: '0.9rem'
                  }}>{skill.level}%</span>
                </div>
                <div style={{
                  height: '8px',
                  background: '#e9ecef',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  position: 'relative'
                }}>
                  <div style={{
                    height: '100%',
                    width: hoveredSkill === idx ? `${skill.level}%` : '0%',
                    background: 'linear-gradient(90deg, #667eea, #764ba2)',
                    borderRadius: '10px',
                    transition: 'width 1s ease-out',
                    boxShadow: hoveredSkill === idx ? '0 0 10px rgba(102, 126, 234, 0.5)' : 'none'
                  }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h3 style={{ 
            color: '#333', 
            marginBottom: '30px',
            fontSize: '1.5rem',
            fontWeight: 600
          }}>Achievements</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {achievements.map((cert, idx) => (
              <div key={idx} style={{
                padding: '25px',
                background: '#fff',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                border: '2px solid transparent'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateX(10px)';
                e.currentTarget.style.borderColor = '#667eea';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(102, 126, 234, 0.2)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
                e.currentTarget.style.borderColor = 'transparent';
                e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{cert.icon}</div>
                <div style={{ 
                  fontWeight: 600,
                  color: '#333',
                  marginBottom: '8px',
                  fontSize: '0.95rem',
                  lineHeight: 1.4
                }}>{cert.name}</div>
                {cert.detail && (
                  <div style={{ 
                    fontSize: '0.85rem',
                    color: '#666',
                    fontStyle: 'italic',
                    marginTop: '8px'
                  }}>{cert.detail}</div>
                )}
              </div>
            ))}
          </div>
          
          <h3 style={{ 
            color: '#333', 
            marginTop: '50px',
            marginBottom: '30px',
            fontSize: '1.5rem',
            fontWeight: 600
          }}>Courses</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {courses.map((course, idx) => (
              <div key={idx} style={{
                padding: '25px',
                background: '#fff',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                border: '2px solid transparent'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateX(10px)';
                e.currentTarget.style.borderColor = '#667eea';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(102, 126, 234, 0.2)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
                e.currentTarget.style.borderColor = 'transparent';
                e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{course.icon}</div>
                <div style={{ 
                  fontWeight: 600,
                  color: '#333',
                  marginBottom: '8px',
                  fontSize: '0.95rem',
                  lineHeight: 1.4
                }}>{course.name}</div>
                <div style={{ 
                  fontSize: '0.85rem',
                  color: '#666',
                  fontStyle: 'italic',
                  marginTop: '8px'
                }}>{course.provider}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
