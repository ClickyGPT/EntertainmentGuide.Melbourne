import React from 'react';

const Footer = () => {
  return (
    <footer style={{ background: '#111', color: '#999', padding: 'var(--spacing-xl) 0 var(--spacing-md)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <h4 style={{ color: 'white', marginBottom: '1.5rem' }}>Quick Links</h4>
            <ul style={{ lineHeight: '2' }}>
              <li><a href="#">Log In</a></li>
              <li><a href="#">Fundraisers</a></li>
              <li><a href="#">Merchants</a></li>
              <li><a href="#">Work Perks</a></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ color: 'white', marginBottom: '1.5rem' }}>The Boring Stuff</h4>
            <ul style={{ lineHeight: '2' }}>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">T&Cs</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Give us a Bell</a></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ color: 'white', marginBottom: '1.5rem' }}>Get the App</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <img src="https://images.ctfassets.net/sgy7pbwwirky/5fFXuxYig1aQp2JCP8jPUY/f6fafc27daeaaa5d1812d8b439ea2870/5f7f8b2863914a6e22506be6_apple-store-icon-png-free-download-fourjayorg-app-store-icon-png-1000_736_1.svg" alt="App Store" style={{ height: '40px' }} />
              <img src="https://images.ctfassets.net/sgy7pbwwirky/3rT8w8vjI5sdHvLFkAnI84/a017d36e431f5143d3a26e4f2cb64b47/5f7f8b28d2ad9ce1f95d7de1_apple-store-icon-png-free-download-fourjayorg-app-store-icon-png-1000_736_2.svg" alt="Google Play" style={{ height: '40px' }} />
            </div>
          </div>
          
          <div>
            <h4 style={{ color: 'white', marginBottom: '1.5rem' }}>Stalk Us</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#">LinkedIn</a> | <a href="#">Facebook</a> | <a href="#">Instagram</a>
            </div>
          </div>
        </div>
        
        <div style={{ borderTop: '1px solid #333', paddingTop: '2rem', textAlign: 'center', fontSize: '0.9rem' }}>
          <p>We acknowledge the Traditional Owners of the land. They were here first, and we pay our respects to their Elders past, present, and emerging. Always was, always will be.</p>
          <p>&copy; 2025 entertainmentguide.melbourne. No Wukkas.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
