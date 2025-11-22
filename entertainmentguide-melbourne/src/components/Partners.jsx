import React from 'react';

const Partners = () => {
  const partners = [
    { name: "Long Chim", img: "https://images.ctfassets.net/sgy7pbwwirky/2RRquAOow6R7DbmGoRsrTH/fb9c49404d8fc8eaec514fd9293e9d35/Longchim.png" },
    { name: "Hyatt", img: "https://images.ctfassets.net/sgy7pbwwirky/Y8JV5xM1T9wJdNsPkTco2/84cb845088dc0fb7fee4eee553208e08/Hyatt-removebg-preview.png" },
    { name: "Woolworths", img: "https://images.ctfassets.net/sgy7pbwwirky/11EYlHbh5Foiz7T4DiTyTh/64a56fd2855301d68f28e63dee13fae7/Woolworth-removebg-preview.png" },
    { name: "Kiyomi", img: "https://images.ctfassets.net/sgy7pbwwirky/5E2e30p13Y5BL3MA5ilRRk/ed948df56f063337842d9483caa0b275/180706.png" },
    { name: "Qatar", img: "https://images.ctfassets.net/sgy7pbwwirky/KMqI8CUqP0b0bAk2OKCQR/9eb2ae7452317b8a0395dcc7bbe60a3e/qatar_airways_logo.png" },
    { name: "Apple", img: "https://images.ctfassets.net/sgy7pbwwirky/2sEuABUYsZkLJXI50HIbnD/0504deeb9fd599dd7ef32ede76977afe/apple-black-logo-png-transparent.png" },
    { name: "Mecca Bah", img: "https://images.ctfassets.net/sgy7pbwwirky/4t98TSqNq3yiDcGG7TipYG/807358a4196b933f5ef3ad8311c6eb13/Mecca_Bah.png" },
    { name: "Sea World", img: "https://images.ctfassets.net/sgy7pbwwirky/CpL82zkNRGWFlRb81M1Qr/1cdbda8a4e6bfad43ec529127b418145/Seaworld_Resort.png" },
    { name: "Baskin Robbins", img: "https://images.ctfassets.net/sgy7pbwwirky/2OiK9rLyoD298iHD3nEIYs/ba5141974df32cdb4757ee42fce87b9e/2022_BRi_TM_Primary_BrownPink.png" }
  ];

  return (
    <section className="section" style={{ background: 'var(--color-white)', padding: 'var(--spacing-md) 0' }}>
      <div className="container text-center">
        <p style={{ 
          textTransform: 'uppercase', 
          letterSpacing: '2px', 
          fontWeight: 'bold', 
          color: '#999',
          marginBottom: 'var(--spacing-md)'
        }}>
          Join the legends saving heaps at these top-notch joints
        </p>
        
        <div className="marquee-container" style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
          <div className="marquee" style={{ display: 'inline-block', animation: 'scroll 20s linear infinite' }}>
            {partners.map((p, i) => (
              <img 
                key={i} 
                src={p.img} 
                alt={p.name} 
                style={{ 
                  height: '60px', 
                  display: 'inline-block', 
                  margin: '0 30px', 
                  filter: 'grayscale(100%)', 
                  opacity: 0.7,
                  transition: 'all 0.3s ease',
                  verticalAlign: 'middle'
                }}
                onMouseEnter={(e) => { e.target.style.filter = 'grayscale(0%)'; e.target.style.opacity = 1; }}
                onMouseLeave={(e) => { e.target.style.filter = 'grayscale(100%)'; e.target.style.opacity = 0.7; }}
              />
            ))}
            {/* Duplicate for infinite scroll */}
            {partners.map((p, i) => (
              <img 
                key={`dup-${i}`} 
                src={p.img} 
                alt={p.name} 
                style={{ 
                  height: '60px', 
                  display: 'inline-block', 
                  margin: '0 30px', 
                  filter: 'grayscale(100%)', 
                  opacity: 0.7,
                  transition: 'all 0.3s ease',
                  verticalAlign: 'middle'
                }}
                onMouseEnter={(e) => { e.target.style.filter = 'grayscale(0%)'; e.target.style.opacity = 1; }}
                onMouseLeave={(e) => { e.target.style.filter = 'grayscale(100%)'; e.target.style.opacity = 0.7; }}
              />
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default Partners;
