import React, { useEffect } from 'react';

const BankingAppDetail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const goBack = () => {
    window.history.back();
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '100px 60px 60px'
    }}>
      <button 
        onClick={goBack}
        style={{
          position: 'fixed',
          top: '30px',
          left: '30px',
          padding: '12px 30px',
          background: '#fff',
          border: 'none',
          borderRadius: '30px',
          fontWeight: 600,
          fontSize: '1rem',
          cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
          zIndex: 1000,
          transition: 'all 0.3s ease'
        }}
        onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
        onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
      >
        ← Back to Portfolio
      </button>
      
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        background: '#fff',
        borderRadius: '30px',
        padding: '60px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          fontSize: '3rem',
          fontFamily: "'Playfair Display', serif",
          marginBottom: '40px',
          textAlign: 'center',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>Banking App Interface</h1>
        
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '40px'
        }}>
          {['bankingapp1.png', 'bankingapp2.png', 'bankingapp3.png'].map((img, idx) => (
            <div key={idx} style={{
              width: '100%',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 10px 40px rgba(0,0,0,0.15)'
            }}>
              <img 
                src={`/${img}`}
                alt={`Banking App Screen ${idx + 1}`}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block'
                }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `<div style="padding: 100px; text-align: center; background: #f5f5f5; color: #999;">Image ${idx + 1} not found</div>`;
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BankingAppDetail;
