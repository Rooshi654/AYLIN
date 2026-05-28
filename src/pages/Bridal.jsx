import React, { useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { bridalData } from '../data/products';
import './Bridal.css';

export default function Bridal() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="bridal-page">
      <div className="bridal-hero">
        <div className="bridal-hero__overlay" />
        <div className="bridal-hero__content">
          <span className="section-label" style={{ color: 'var(--gold-light)' }}>The Bride</span>
          <h1>Dresses for<br /><em>The Bride</em></h1>
          <p>Timeless elegance for your most extraordinary day.</p>
        </div>
      </div>

      <section className="bridal-intro">
        <div className="bridal-intro__text">
          <span className="section-label">Our Bridal Promise</span>
          <h2>A Gown as Unique<br /><em>as Your Love Story</em></h2>
          <div className="divider" style={{ margin: '24px 0' }} />
          <p>Every Aylin bridal gown is made to order — draped, fitted, and hand-finished in our atelier. We invite you to schedule a private consultation where our designers will guide you through each fabric and silhouette, creating a piece that is entirely and unmistakably yours.</p>
          <a href="#" className="text-link">Book a Bridal Appointment →</a>
        </div>
        <div className="bridal-intro__stats">
          {[
            { num: '200+', label: 'Brides Dressed' },
            { num: '12', label: 'Weeks to Create' },
            { num: '100%', label: 'Made to Order' },
          ].map(s => (
            <div key={s.label} className="bridal-stat">
              <span className="bridal-stat__num">{s.num}</span>
              <span className="bridal-stat__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bridal-grid-section">
        <div className="bridal-grid-header">
          <span className="section-label">The Collection</span>
          <h2>Bridal Edit 2026</h2>
        </div>
        <div className="bridal-products-grid">
          {bridalData.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="bridal-experience">
        <div className="bridal-experience__img">
          <img src="https://i.pinimg.com/1200x/35/80/ff/3580ffadad7e5a174d88082cee329f54.jpg" alt="Atelier experience" />
        </div>
        <div className="bridal-experience__content">
          <span className="section-label">The Aylin Experience</span>
          <h2>Your Private<br /><em>Atelier Appointment</em></h2>
          <div className="divider" style={{ margin: '24px 0' }} />
          <div className="experience-steps">
            {[
              { n: '01', title: 'Consultation', text: 'A private session with our lead designer to discuss your vision, preferences, and wedding aesthetic.' },
              { n: '02', title: 'Design & Fabric', text: 'We curate fabrics and sketch preliminary designs, sourced from our exclusive textile partners.' },
              { n: '03', title: 'Fittings', text: 'Two to three fittings ensure the gown moves and fits exactly as it should.' },
              { n: '04', title: 'Delivery', text: 'Your gown arrives carefully preserved and ready for your most important day.' },
            ].map(step => (
              <div key={step.n} className="experience-step">
                <span className="step-num">{step.n}</span>
                <div>
                  <h4>{step.title}</h4>
                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
          <a href="#" className="btn-dark" style={{ marginTop: '40px', display: 'inline-block' }}>Schedule Appointment</a>
        </div>
      </section>
    </div>
  );
}
