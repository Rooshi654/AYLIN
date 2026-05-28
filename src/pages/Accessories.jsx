import React, { useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { accessoriesData } from '../data/products';
import './Accessories.css';

export default function Accessories() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="accessories-page">
      <div className="acc-hero">
        <div className="acc-hero__overlay" />
        <div className="acc-hero__content">
          <span className="section-label" style={{ color: 'var(--gold-light)' }}>Accessories</span>
          <h1>The Finishing<br /><em>Touch</em></h1>
          <p>Carefully curated pieces that complete every look.</p>
        </div>
      </div>

      <section className="acc-grid-section">
        <div className="acc-header">
          <span className="section-label">All Accessories</span>
          <h2>Curated Essentials</h2>
        </div>
        <div className="acc-grid">
          {accessoriesData.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="acc-banner">
        <div className="acc-banner__left">
          <img src="https://i.pinimg.com/736x/62/ad/fe/62adfe10cec9aead23055c934d47e0ae.jpg" alt="Accessories" />
        </div>
        <div className="acc-banner__right">
          <img src="https://i.pinimg.com/736x/7e/03/35/7e03351b69e30ee887a6a725d0072f4c.jpg" alt="Accessories" />
          <img src="https://i.pinimg.com/736x/dd/6a/58/dd6a58bb1239dbad966ad95b8eedb148.jpg" alt="Accessories" />
        </div>
        <div className="acc-banner__text">
          <span className="section-label">Custom Orders</span>
          <h2>Bespoke<br /><em>Accessories</em></h2>
          <p>Our artisans craft one-of-a-kind accessories tailored to your specifications. From monogrammed clutches to custom jewelry, every detail is considered.</p>
          <a href="#" className="btn-dark">Enquire Now</a>
        </div>
      </section>
    </div>
  );
}
