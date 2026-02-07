import React, { useEffect, useState } from 'react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        padding: scrolled ? '15px 60px' : '25px 60px',
        background: scrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.08)' : '0 2px 10px rgba(0,0,0,0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 1000,
        transition: 'all 0.3s ease'
      }}>
        <div style={{ display: 'flex', gap: '30px' }}>
          {[
            { name: 'About', link: '#curious' },
            { name: 'Projects', link: '#projects' },
            { name: 'Skills', link: '#skills' }
          ].map((item, idx) => (
            <a key={idx} href={item.link} style={{
              color: '#333',
              fontWeight: 500,
              fontSize: '0.95rem',
              transition: 'all 0.3s ease',
              position: 'relative'
            }}>
              {item.name}
            </a>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          {[
            { logo: '/linkedin-logo-linkedin-icon-transparent-free-png.webp', link: 'https://www.linkedin.com/in/anusha-gahukar-9a96841b2', label: 'LinkedIn' },
            { logo: '/GitHub-Logo.png', link: 'https://github.com/Anusha-git-projects', label: 'GitHub' },
            { logo: '/instagram-logo-instagram-icon-transparent-free-png.webp', link: 'https://www.instagram.com/anushaa_gahukar?igsh=MWM1OWpmZWZucXdrZQ==', label: 'Instagram' }
          ].map((social, idx) => (
            <a 
              key={idx}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              title={social.label}
              style={{
                transition: 'transform 0.3s ease',
                display: 'inline-block'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.15)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <img src={social.logo} alt={social.label} style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
            </a>
          ))}
        </div>
      </nav>
      <header style={{
        minHeight: '100vh',
        background: '#fff',
        color: '#000',
        padding: '140px 60px 60px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '15vw',
          fontWeight: 900,
          color: 'transparent',
          WebkitTextStroke: '2px rgba(0,0,0,0.08)',
          whiteSpace: 'nowrap',
          zIndex: 0,
          animation: 'marqueeText 20s linear infinite',
          fontFamily: "'Poppins', sans-serif"
        }}>
          I'M ANUSHA • I'M ANUSHA • I'M ANUSHA •
        </div>
        
        <div style={{ 
          position: 'relative', 
          zIndex: 1,
          maxWidth: '1400px',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '80px',
          flexWrap: 'wrap'
        }}>
          {/* Left side - Text content */}
          <div style={{ 
            flex: 1, 
            minWidth: '400px',
            animation: 'slideToLeft 0.8s ease-out 1.2s backwards'
          }}>
            <div style={{
              marginBottom: '40px'
            }}>
              <h1 style={{ 
                margin: '0 0 30px 0', 
                fontSize: 'clamp(3rem, 8vw, 7rem)',
                fontWeight: 900,
                fontFamily: "'Poppins', sans-serif",
                letterSpacing: '-0.04em',
                color: '#000',
                lineHeight: 0.9,
                animation: 'popUpInPlace 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
              }}>I'm Anusha Gahukar</h1>
              
              <p style={{ 
                margin: '0', 
                fontSize: 'clamp(1.2rem, 2.5vw, 2rem)', 
                lineHeight: 1.4,
                color: '#666',
                fontWeight: 600,
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
                animation: 'popUpInPlace 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) 0.4s backwards'
              }}>Business Analyst & Data Engineer</p>
            </div>
            
            <p style={{
              fontSize: 'clamp(1rem, 1.5vw, 1.3rem)',
              margin: '40px 0',
              color: '#888',
              lineHeight: 1.8,
              animation: 'fadeInUp 0.8s ease-out 1.4s backwards',
              fontWeight: 400,
              letterSpacing: '0.03em'
            }}>"From raw data to reliable decisions--- that's my work."</p>
            
            <div style={{
              marginTop: '50px',
              display: 'flex',
              gap: '20px',
              animation: 'fadeInUp 0.8s ease-out 1.6s backwards'
            }}>
              <a href="#contact" style={{
                padding: '18px 45px',
                background: '#000',
                color: '#fff',
                borderRadius: '50px',
                fontWeight: 600,
                fontSize: '0.95rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                transition: 'all 0.3s ease',
                display: 'inline-block'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}>Get In Touch</a>
              <a href="#projects" style={{
                padding: '18px 45px',
                background: 'transparent',
                color: '#000',
                border: '2px solid #000',
                borderRadius: '50px',
                fontWeight: 600,
                fontSize: '0.95rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                transition: 'all 0.3s ease',
                display: 'inline-block'
              }}
              onMouseOver={(e) => {
                e.target.style.background = '#000';
                e.target.style.color = '#fff';
                e.target.style.transform = 'translateY(-3px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.color = '#000';
                e.target.style.transform = 'translateY(0)';
              }}>View Projects</a>
            </div>
          </div>
          
          {/* Right side - Video placeholder */}
          <div style={{ 
            flex: 1, 
            minWidth: '400px', 
            display: 'flex', 
            justifyContent: 'center',
            animation: 'popUpRight 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) 1.2s backwards'
          }}>
            <div style={{
              width: '100%',
              maxWidth: '500px',
              height: '400px',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '2px solid #e0e0e0',
              boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
              background: '#000',
              position: 'relative'
            }}>
              <video 
                src="/myintroduction.mov"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  cursor: 'pointer'
                }}
                autoPlay
                muted={isMuted}
                loop
                playsInline
                controls
                onClick={(e) => {
                  setIsMuted(!isMuted);
                  if (isMuted) {
                    e.target.muted = false;
                  }
                }}
              />
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;

const style = document.createElement('style');
style.textContent = `
  @keyframes popUpInPlace {
    0% { 
      opacity: 0;
      transform: scale(0.5);
    }
    100% { 
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes slideToLeft {
    0% {
      transform: translateX(150px);
    }
    100% {
      transform: translateX(0);
    }
  }
  
  @keyframes popUpRight {
    0% {
      opacity: 0;
      transform: scale(0.5) translateX(50px);
    }
    100% {
      opacity: 1;
      transform: scale(1) translateX(0);
    }
  }
  
  @keyframes marqueeText {
    0% {
      transform: translate(-50%, -50%);
    }
    100% {
      transform: translate(-150%, -50%);
    }
  }
`;
document.head.appendChild(style);
