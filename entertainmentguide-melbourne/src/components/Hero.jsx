import React from 'react';

const Hero = () => {
  return (
    <section className="section hero" style={{
      background: 'linear-gradient(135deg, var(--color-blue-deep) 0%, var(--color-blue-royal) 100%)',
      color: 'white',
      paddingTop: 'var(--spacing-xl)',
      paddingBottom: 'var(--spacing-xl)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-lg)', alignItems: 'center' }}>
        
        {/* Text Content */}
        <div className="hero-content" style={{ zIndex: 2 }}>
          <div style={{ 
            display: 'inline-block', 
            background: 'var(--color-wattle)', 
            color: 'var(--color-charcoal)', 
            padding: '0.5rem 1rem', 
            borderRadius: '4px', 
            fontWeight: 'bold', 
            marginBottom: '1rem',
            transform: 'rotate(-2deg)'
          }}>
            FAIR DINKUM SAVINGS
          </div>
          
          <h1>Live Like a King on a Pauper's Budget.</h1>
          
          <h2 style={{ fontSize: '1.5rem', fontWeight: '400', marginBottom: '2rem', opacity: 0.9 }}>
            Slash your bills by 50%. <span style={{ fontFamily: 'var(--font-accent)', color: 'var(--color-wattle)' }}>Serious.</span>
          </h2>
          
          <p style={{ marginBottom: '2rem', fontSize: '1.2rem' }}>
            Unlock over <strong>$20k in value</strong>. That's more savings than you can poke a stick at. 
            We've got <strong>15,000+ spots</strong> across Oz and NZ where you can flash your phone and keep your cash.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-primary">Grab It Now</button>
            <button className="btn btn-outline">Have a Squiz</button>
          </div>
        </div>

        {/* Image Content */}
        <div className="hero-image" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            background: 'var(--color-ochre)',
            color: 'white',
            padding: '2rem',
            borderRadius: '50%',
            fontWeight: '800',
            fontSize: '1.5rem',
            transform: 'rotate(15deg)',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '120px',
            height: '120px',
            textAlign: 'center'
          }}>
            <span>50%</span>
            <span style={{ fontSize: '0.8rem' }}>OFF</span>
          </div>
          
          <img 
            src="https://images.ctfassets.net/sgy7pbwwirky/5OrwSeA2mUxy1ntaucBbX0/7abd6a30108b9950b82071f35967b4f7/BUYNOW-BlackFriday-Campaign-DesktopBanner-131125.png" 
            alt="Mates having a laugh" 
            style={{ 
              borderRadius: '20px', 
              boxShadow: 'var(--shadow-lg)',
              border: '4px solid rgba(255,255,255,0.2)',
              transform: 'perspective(1000px) rotateY(-5deg)'
            }} 
          />
        </div>
      </div>

      {/* Mobile Responsive Styles (Inline for MVP simplicity, ideally in CSS) */}
      <style>{`
        @media (max-width: 768px) {
          .container { grid-template-columns: 1fr !important; text-align: center; }
          .hero-content { order: 2; }
          .hero-image { order: 1; margin-bottom: 2rem; }
          .hero-image img { transform: none !important; }
          .hero h1 { font-size: 2.5rem; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
