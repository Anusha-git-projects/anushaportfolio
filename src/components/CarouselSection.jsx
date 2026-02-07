import React from 'react';

// Add your hobby/interest images here
const images = [
  '/PHOTO-2026-01-19-14-46-26.jpg',
  '/PHOTO-2026-01-19-14-46-27 (1).jpg',
  '/PHOTO-2026-01-19-14-46-27.jpg',
  '/PHOTO-2026-01-19-14-51-39 (1).jpg',
  '/PHOTO-2026-01-19-14-51-39 (2).jpg',
  '/PHOTO-2026-01-19-14-51-39 (3).jpg',
  '/PHOTO-2026-01-19-14-51-39.jpg',
  '/PHOTO-2026-01-19-15-01-30.jpg',
  '/PHOTO-2026-01-19-15-04-29.jpg',
  '/PHOTO-2026-01-19-15-08-56.jpg',
  '/PHOTO-2026-01-19-15-09-08.jpg',
  '/PHOTO-2026-01-19-15-09-10.jpg',
  '/PHOTO-2026-01-19-15-49-01.jpg'
];

const CarouselSection = () => {
  // Duplicate images for seamless loop
  const duplicatedImages = [...images, ...images, ...images];

  return (
    <section style={{ 
      padding: '80px 0', 
      overflow: 'hidden',
      background: 'linear-gradient(to right, #f8f9fa, #ffffff)'
    }}>
      <div style={{
        display: 'flex',
        gap: '30px',
        animation: 'marquee 25s linear infinite',
        width: 'fit-content'
      }}>
        {duplicatedImages.map((img, idx) => (
          <div key={idx} style={{
            minWidth: '400px',
            height: '300px',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
            flexShrink: 0
          }}>
            <img 
              src={img} 
              alt={`Memory ${idx + 1}`} 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'contain',
                display: 'block',
                background: '#f5f5f5'
              }} 
              onError={(e) => {
                e.target.parentElement.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
                e.target.style.display = 'none';
              }}
            />
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }
      `}</style>
    </section>
  );
};

export default CarouselSection;
