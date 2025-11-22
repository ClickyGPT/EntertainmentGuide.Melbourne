import React from 'react';

const DealSection = () => {
  return (
    <section className="section" style={{ background: 'var(--color-dark-bg)', color: 'white', position: 'relative' }}>
      <div className="container">
        <div style={{ 
          border: '2px solid var(--color-wattle)', 
          borderRadius: '20px', 
          padding: 'var(--spacing-lg)',
          background: 'rgba(255,255,255,0.05)',
          position: 'relative'
        }}>
          {/* Badge */}
          <div style={{
            position: 'absolute',
            top: '-25px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--color-wattle)',
            color: 'var(--color-charcoal)',
            padding: '0.5rem 2rem',
            borderRadius: '50px',
            fontWeight: '800',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            boxShadow: '0 0 20px rgba(255, 214, 0, 0.5)'
          }}>
            Limited Time Only
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-lg)', alignItems: 'center' }}>
            <div>
              <h2 style={{ color: 'var(--color-wattle)' }}>Buy One, Gift One. <br/>(Don't Be Tight)</h2>
              <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                Grab a Single City Membership for <strong>70 bucks</strong>. <br/>
                And we'll upgrade you to Multi-City for <span style={{ color: 'var(--color-green)', fontWeight: 'bold' }}>FREE</span> on both. How good's that?
              </p>
              
              <ul style={{ marginBottom: '2rem' }}>
                {[
                  "Buy One, Gift One Free (Sort out a pressie)",
                  "Multi-City Upgrade (Bali included!)",
                  "12 Months of savings",
                  "90 Days to activate",
                  "20% goes to charity"
                ].map((item, i) => (
                  <li key={i} style={{ marginBottom: '0.8rem', display: 'flex', alignItems: 'center' }}>
                    <span style={{ color: 'var(--color-green)', marginRight: '10px', fontSize: '1.2rem' }}>✅</span>
                    {item}
                  </li>
                ))}
              </ul>
              
              <button className="btn btn-primary" style={{ width: '100%', maxWidth: '300px' }}>Grab It Now</button>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                background: 'white', 
                color: 'var(--color-charcoal)', 
                padding: '2rem', 
                borderRadius: '16px', 
                display: 'inline-block',
                transform: 'rotate(3deg)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
              }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>TOTAL VALUE</div>
                <div style={{ fontSize: '4rem', fontWeight: '800', color: 'var(--color-ochre)', lineHeight: 1 }}>$140+</div>
                <div style={{ fontSize: '1.2rem', textDecoration: 'line-through', color: '#999' }}>Normally $240</div>
                <div style={{ marginTop: '1rem', fontWeight: 'bold' }}>YOU PAY $70</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          .container > div > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default DealSection;
