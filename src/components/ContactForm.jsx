import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

const ContactForm = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const onSubmit = data => {
    setIsSubmitting(true);
    setTimeout(() => {
      alert('Message sent successfully! I\'ll get back to you soon.');
      console.log(data);
      reset();
      setIsSubmitting(false);
    }, 1000);
  };

  const inputStyle = {
    padding: '16px 20px',
    borderRadius: '12px',
    border: '2px solid #e9ecef',
    fontSize: '1rem',
    fontFamily: 'inherit',
    transition: 'all 0.3s ease',
    width: '100%'
  };

  return (
    <section id="contact" style={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#fff',
      textAlign: 'center'
    }}>
      <div style={{ marginBottom: '20px' }}>
        <span style={{
          display: 'inline-block',
          padding: '6px 16px',
          background: 'rgba(255,255,255,0.2)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          fontSize: '0.85rem',
          fontWeight: 600
        }}>Get In Touch</span>
      </div>
      <h2 style={{ color: '#fff', marginBottom: '15px' }}>Let's Work Together</h2>
      <p style={{ 
        maxWidth: '600px', 
        margin: '0 auto 50px',
        opacity: 0.95,
        fontSize: '1.1rem',
        lineHeight: 1.6
      }}>
        Have a project in mind or want to discuss opportunities? I'd love to hear from you!
      </p>
      
      <form 
        onSubmit={handleSubmit(onSubmit)} 
        style={{ 
          maxWidth: 600, 
          margin: '0 auto', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 20,
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          padding: '50px',
          borderRadius: '30px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}
      >
        <div style={{ display: 'flex', gap: '20px' }}>
          <input 
            {...register('name', { required: true })} 
            placeholder="First Name *" 
            style={{
              ...inputStyle,
              borderColor: errors.name ? '#ff6b6b' : '#e9ecef'
            }}
            onFocus={(e) => e.target.style.borderColor = '#fff'}
            onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
          />
          <input 
            {...register('surname', { required: true })} 
            placeholder="Last Name *" 
            style={{
              ...inputStyle,
              borderColor: errors.surname ? '#ff6b6b' : '#e9ecef'
            }}
            onFocus={(e) => e.target.style.borderColor = '#fff'}
            onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
          />
        </div>
        <input 
          {...register('email', { 
            required: true,
            pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i
          })} 
          type="email" 
          placeholder="Email Address *" 
          style={{
            ...inputStyle,
            borderColor: errors.email ? '#ff6b6b' : '#e9ecef'
          }}
          onFocus={(e) => e.target.style.borderColor = '#fff'}
          onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
        />
        <textarea 
          {...register('message', { required: true })} 
          placeholder="Your Message *" 
          rows={6} 
          style={{
            ...inputStyle,
            borderColor: errors.message ? '#ff6b6b' : '#e9ecef',
            resize: 'vertical'
          }}
          onFocus={(e) => e.target.style.borderColor = '#fff'}
          onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
        />
        <button 
          type="submit" 
          disabled={isSubmitting}
          style={{ 
            padding: '18px 0', 
            borderRadius: '12px', 
            background: '#fff',
            color: '#667eea', 
            border: 'none', 
            fontWeight: 600,
            fontSize: '1.1rem',
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s ease',
            opacity: isSubmitting ? 0.7 : 1,
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
          }}
          onMouseOver={(e) => !isSubmitting && (e.target.style.transform = 'translateY(-3px)', e.target.style.boxShadow = '0 15px 40px rgba(0,0,0,0.3)')}
          onMouseOut={(e) => (e.target.style.transform = 'translateY(0)', e.target.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)')}
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
      
      <div style={{ marginTop: 60 }}>
        <div style={{ 
          display: 'flex',
          gap: '40px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginTop: '40px'
        }}>
          {[
            { icon: '📧', text: 'anusha.gahukar7@gmail.com', label: 'Email', link: 'mailto:anusha.gahukar7@gmail.com' },
            { icon: '💼', text: 'LinkedIn', label: 'Connect on LinkedIn', link: 'https://www.linkedin.com/in/anusha-gahukar-9a96841b2' },
            { icon: '💻', text: 'GitHub', label: 'View my work', link: 'https://github.com/Anusha-git-projects' }
          ].map((contact, idx) => (
            <a 
              key={idx} 
              href={contact.link}
              target={contact.link.startsWith('http') ? '_blank' : '_self'}
              rel={contact.link.startsWith('http') ? 'noopener noreferrer' : ''}
              style={{
                textAlign: 'center',
                transition: 'transform 0.3s ease',
                textDecoration: 'none',
                color: 'inherit'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{contact.icon}</div>
              <div style={{ fontWeight: 600, marginBottom: '5px' }}>{contact.label}</div>
              <div style={{ opacity: 0.9, fontSize: '0.95rem' }}>{contact.text}</div>
            </a>
          ))}
        </div>
        <p style={{ 
          marginTop: 50,
          paddingTop: 40,
          borderTop: '1px solid rgba(255,255,255,0.2)',
          opacity: 0.8,
          fontSize: '0.9rem'
        }}>
          © 2026 Anusha. Crafted with passion and precision.
        </p>
      </div>
    </section>
  );
};

export default ContactForm;
