import React from 'react';

const TestimonialCard = ({ quote, author, location, title }) => (
  <div style={{
    background: 'white',
    padding: '2rem',
    borderRadius: '16px',
    boxShadow: 'var(--shadow-sm)',
    border: '1px solid #eee',
    position: 'relative'
  }}>
    <div style={{ 
      position: 'absolute', 
      top: '-15px', 
      left: '2rem', 
      background: 'var(--color-blue-deep)', 
      color: 'white', 
      padding: '0.2rem 1rem', 
      borderRadius: '20px', 
      fontSize: '0.8rem', 
      fontWeight: 'bold' 
    }}>
      {title}
    </div>
    <p style={{ fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '1.5rem', marginTop: '1rem' }}>"{quote}"</p>
    <div>
      <strong style={{ display: 'block', color: 'var(--color-charcoal)' }}>{author}</strong>
      <span style={{ color: '#666', fontSize: '0.9rem' }}>{location}</span>
    </div>
  </div>
);

const Testimonials = () => {
  return (
    <section className="section">
      <div className="container">
        <h2 className="text-center text-blue" style={{ marginBottom: 'var(--spacing-lg)' }}>What the Mob Says</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          <TestimonialCard 
            title="Piece of Piss"
            quote="Deadset easiest thing to use. I can be out in the sticks or in the city, always a bargain nearby."
            author="Shazza"
            location="Frankston"
          />
          <TestimonialCard 
            title="Ripper Deals"
            quote="Never tried half these places before, but with a discount? Why not have a crack!"
            author="Dazza"
            location="Broady"
          />
          <TestimonialCard 
            title="Keeps the Rugrats Happy"
            quote="Gives me and the 5 kids an excuse to stuff our faces and not go broke. Beauty."
            author="Kylie"
            location="Narre Warren"
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
