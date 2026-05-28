import React, { useEffect } from 'react';
import './Atelier.css';

export default function Atelier() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="atelier-page">
      <div className="atelier-hero">
        <div className="atelier-hero__overlay" />
        <div className="atelier-hero__content">
          <span className="section-label" style={{ color: 'var(--gold-light)' }}>The Atelier</span>
          <h1>Where Every<br /><em>Stitch Begins</em></h1>
        </div>
      </div>

      <section className="atelier-story">
        <div className="atelier-story__text">
          <span className="section-label">Our Origin</span>
          <h2>Crafted with<br /><em>Intention</em></h2>
          <div className="divider" style={{ margin: '24px 0' }} />
          <p>AYLIN was founded in 2019 in a quiet sunlit studio, with a singular mission: to create clothing that outlasts trend, that fits a woman as though made for her — because it was. Every piece begins here, in the atelier, where our master craftspeople spend weeks perfecting each silhouette.</p>
          <p>We work exclusively with European mills for our base fabrics — French silks, Italian linens, Belgian laces — selected by hand each season during our fabric tours.</p>
        </div>
        <div className="atelier-story__img">
          <img src="https://i.pinimg.com/736x/1e/5c/2e/1e5c2ed934c58b44f2aa1c697f7e1d72.jpg" alt="Atelier" />
        </div>
      </section>

      <section className="atelier-values">
        {[
          { icon: '◈', title: 'Slow Fashion', text: 'We produce in small quantities, made to order, reducing waste and ensuring quality at every step.' },
          { icon: '✦', title: 'European Fabrics', text: 'All fabrics are sourced from heritage European mills with decades of craft behind every weave.' },
          { icon: '◇', title: 'Handcrafted', text: 'Every garment involves over 60 hours of hand-finishing by our in-house team of skilled artisans.' },
          { icon: '○', title: 'Ethical Wages', text: 'Our craftspeople are paid living wages and work in a healthy, inspiring studio environment.' },
        ].map(v => (
          <div key={v.title} className="atelier-value">
            <span className="atelier-value__icon">{v.icon}</span>
            <h4>{v.title}</h4>
            <p>{v.text}</p>
          </div>
        ))}
      </section>

      <section className="atelier-gallery">
        <div className="atelier-gallery__large">
          <img src="https://i.pinimg.com/736x/61/bc/3c/61bc3c392c133338c20545be72d67ba1.jpg" alt="Atelier" />
        </div>
        <div className="atelier-gallery__small">
          <img src="https://i.pinimg.com/1200x/8f/30/88/8f308895991ed736bdd837aa9442b4db.jpg" alt="Atelier" />
          <img src="https://i.pinimg.com/736x/45/80/dc/4580dcfa2041ef534604e77c6ec16c42.jpg" alt="Atelier" />
        </div>
      </section>

      <section className="atelier-visit">
        <span className="section-label">Visit Us</span>
        <h2>The Aylin <em>Studio</em></h2>
        <div className="divider" />
        <div className="atelier-info">
          <div className="atelier-info-block">
            <h4>Address</h4>
            <p>14 Rue du Faubourg<br />Paris, France 75008</p>
          </div>
          <div className="atelier-info-block">
            <h4>Hours</h4>
            <p>Monday – Saturday<br />10:00 AM – 7:00 PM</p>
          </div>
          <div className="atelier-info-block">
            <h4>Appointments</h4>
            <p>Private fittings available<br />by appointment only</p>
          </div>
          <div className="atelier-info-block">
            <h4>Contact</h4>
            <p>atelier@aylin.com<br />+33 1 42 65 00 00</p>
          </div>
        </div>
        <a href="mailto:atelier@aylin.com" className="btn-dark" style={{ display: 'inline-block', marginTop: '48px' }}>Book an Appointment</a>
      </section>
    </div>
  );
}
