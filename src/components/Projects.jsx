import React, { useState } from 'react';

const projects = [
  {
    image: `${import.meta.env.BASE_URL}portfolio/rupeelens/screenshots/01-spending-dashboard.png`,
    title: 'RupeeLens',
    description: 'I redesigned a personal finance dashboard and built a walkthrough for international students who are budgeting for a move, settling in and comparing the cost of sending money home.',
    tech: ['React', 'TypeScript', 'Playwright'],
    caseStudy: `${import.meta.env.BASE_URL}portfolio/rupeelens/`
  },
  {
    image: `${import.meta.env.BASE_URL}portfolio/wear-what-you-own/assets/project-cover.webp`,
    title: 'Wear What You Own',
    description: 'I built a digital wardrobe to help people restyle what they already own before buying something new. The project explores how wardrobe reuse and secondhand exchange can address textile waste.',
    tech: ['Textile sustainability', 'Next.js', 'Supabase'],
    caseStudy: `${import.meta.env.BASE_URL}portfolio/wear-what-you-own/`
  },
  {
    image: '/project1.png',
    title: 'Azure Databricks and Spark',
    description: 'I built an Azure Databricks pipeline (Bronze–Silver–Gold) using PySpark & Delta Lake for B2B analytics and developed a Power BI Sales Forecasting dashboard utilizing time-series insights for business decisions. This was part of a project involving the building and migration of large-scale ADAS data platforms in collaboration with Bosch, CARIAD, and Volkswagen. I led the migration of 20+ teams from Azure-native workflows to Azure Databricks, processing crores of records with 100% data accuracy.',
    tech: ['Databricks', 'Azure', 'PySpark'],
    impact: '100% accuracy'
  },
  {
    image: '/project2.png',
    title: 'Sales Forecasting and Business Analytics Dashboard',
    description: 'I migrated SAP and legacy systems with ~99% accuracy, built 30+ Power BI and Qlik Sense dashboards, and reduced manual reporting by 40%, working closely at the intersection of business and technology.',
    tech: ['Power BI', 'QlikSense', 'SQL'],
    impact: '40% reduction'
  },
  {
    image: '/project3.avif',
    title: 'E-Health Card',
    description: 'I began my journey building end-to-end Oracle APEX applications, including a QR-enabled E-Health Card for a Melghat forest Department — which contained the entire medical history of patient, medical reports, bill, pathology labs etc.',
    tech: ['Oracle APEX', 'SQL', 'Database'],
    impact: 'End-to-end'
  },
  {
    image: '/project4.avif',
    title: 'Banking App Interface',
    description: 'This is a passion project where, I learned about Figma, User experience and user interface.',
    tech: ['Figma', 'User Interface', 'User Experience'],
    link: '/banking-app'
  }
];

const Projects = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="projects" style={{ textAlign: 'center' }}>
      <h2 style={{ textAlign: 'center' }}>Featured Projects</h2>
      <p style={{ 
        textAlign: 'center', 
        maxWidth: '700px', 
        margin: '0 auto 60px',
        color: '#666',
        fontSize: '1.1rem',
        lineHeight: 1.6
      }}>
        A selection of my work in data analytics, product design and textile sustainability.
      </p>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '40px'
      }}>
        {projects.map((project, idx) => {
          const handleClick = () => {
            if (project.link) {
              window.location.hash = project.link;
            }
          };
          
          return (
          <div 
            key={idx}
            onClick={handleClick}
            style={{ 
              background: '#fff',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: hoveredIndex === idx 
                ? '0 20px 60px rgba(25, 118, 210, 0.3)' 
                : '0 10px 30px rgba(0,0,0,0.1)',
              transition: 'all 0.4s ease',
              transform: hoveredIndex === idx ? 'translateY(-10px)' : 'translateY(0)',
              cursor: project.link ? 'pointer' : 'default'
            }}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div style={{
              height: '220px',
              background: `linear-gradient(135deg, ${idx % 2 === 0 ? '#1976d2' : '#9c27b0'}, ${idx % 2 === 0 ? '#42a5f5' : '#ba68c8'})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <img 
                src={project.image} 
                alt={project.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: 0.9,
                  transition: 'transform 0.4s ease',
                  transform: hoveredIndex === idx ? 'scale(1.1)' : 'scale(1)'
                }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `<div style=\"color: white; font-size: 3rem;\">${['📊', '📈', '💼', '🎯'][idx]}</div>`;
                }}
              />
              {project.impact && (
                <div style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  background: 'rgba(255,255,255,0.9)',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: idx % 2 === 0 ? '#1976d2' : '#9c27b0'
                }}>{project.impact}</div>
              )}
            </div>
            <div style={{ padding: '30px', textAlign: 'left' }}>
              <h3 style={{ 
                marginBottom: '15px', 
                color: '#333',
                fontSize: '1.3rem',
                fontWeight: 600
              }}>{project.title}</h3>
              <p style={{ 
                lineHeight: 1.7, 
                color: '#666',
                marginBottom: '20px',
                fontSize: '0.95rem'
              }}>{project.description}</p>
              {project.caseStudy && <a href={project.caseStudy} style={{ color: '#46513a', fontWeight: 650 }}>View the case study →</a>}
              <div style={{ 
                display: 'flex', 
                gap: '10px', 
                flexWrap: 'wrap',
                marginTop: '20px'
              }}>
                {project.tech.map((tech, techIdx) => (
                  <span key={techIdx} style={{
                    padding: '6px 14px',
                    background: 'linear-gradient(135deg, #f5f7fa, #c3cfe2)',
                    borderRadius: '15px',
                    fontSize: '0.8rem',
                    fontWeight: 500,
                    color: '#1976d2'
                  }}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
