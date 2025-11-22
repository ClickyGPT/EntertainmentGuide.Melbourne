import React from 'react';

const ValueCard = ({ icon, title, subtitle, desc, link }) => (
  <div className="value-card float-hover" style={{
    background: 'white',
    padding: '2rem',
    borderRadius: '16px',
    boxShadow: 'var(--shadow-md)',
    border: '1px solid #eee',
    textAlign: 'left'
  }}>
    <div style={{ marginBottom: '1.5rem' }}>{icon}</div>
    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{title}</h3>
    <p style={{ color: 'var(--color-ochre)', fontWeight: 'bold', marginBottom: '1rem' }}>{subtitle}</p>
    <p style={{ color: '#666', marginBottom: '1.5rem' }}>{desc}</p>
    {link && (
      <a href={link} style={{ color: 'var(--color-blue-deep)', fontWeight: 'bold', textDecoration: 'underline' }}>
        Reckon how much? &rarr;
      </a>
    )}
  </div>
);

const ValueGrid = () => {
  return (
    <section className="section" style={{ background: '#f9f9f9' }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h2 className="text-blue">Why Bother?</h2>
          <p>Seriously, it's a no-brainer.</p>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          <ValueCard 
            icon={
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-ochre)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="6" width="20" height="12" rx="2" />
                <circle cx="12" cy="12" r="2" />
                <path d="M6 12h.01M18 12h.01" />
              </svg>
            }
            title="1. Save Dosh Instantly"
            subtitle="Up to $20k in your back pocket."
            desc="Don't be a drongo paying full price. Stop burning cash."
            link="#"
          />
          
          <ValueCard 
            icon={
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-blue-deep)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
              </svg>
            }
            title="2. New Stuff Daily"
            subtitle="15,000+ Choices."
            desc="From a fancy feed to a greasy spoon, movies to rollercoasters. Never a dull moment."
          />
          
          <ValueCard 
            icon={
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            }
            title="3. Chuck Coin to Charity"
            subtitle="$110 Million+ Raised."
            desc="20% of your cash goes straight to the local legends raising money. Good on ya."
          />
        </div>
      </div>
    </section>
  );
};

export default ValueGrid;
