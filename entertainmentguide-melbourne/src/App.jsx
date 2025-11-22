import React from 'react';
import Hero from './components/Hero';
import Partners from './components/Partners';
import ValueGrid from './components/ValueGrid';
import DealSection from './components/DealSection';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Hero />
      <Partners />
      <ValueGrid />
      <DealSection />
      <Testimonials />
      
      {/* B2B / Fundraiser Teaser (Simple Section) */}
      <section className="section" style={{ background: 'var(--color-blue-deep)', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'var(--color-wattle)' }}>Get On Board</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginTop: '3rem' }}>
            <div>
              <h3>For Fundraisers</h3>
              <p>Raise cash without lifting a finger. 20% cut for your club.</p>
              <button className="btn btn-outline" style={{ marginTop: '1rem' }}>Start Raking It In</button>
            </div>
            <div>
              <h3>For Businesses</h3>
              <p>Get punters through the door for free. No fees, no worries.</p>
              <button className="btn btn-outline" style={{ marginTop: '1rem' }}>Join the Crew</button>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

export default App;
