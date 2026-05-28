import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { collectionData, lookbookImages } from '../data/products';
import './Home.css';

const heroSlides = [
  { img: "https://i.pinimg.com/736x/6c/54/5e/6c545ea72152de12f5c03de346e145f5.jpg", label: "Spring Series" },
  { img: "https://i.pinimg.com/1200x/3f/dd/34/3fdd344c2170e820cdf3fb485e77578d.jpg", label: "Midnight Blues" },
  { img: "https://i.pinimg.com/1200x/be/ea/c8/beeac8f78c8a6d43fa0a6f1941711896.jpg", label: "The Atelier" },
];

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState('spring');
  const intervalRef = useRef();
  useReveal();

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveSlide(p => (p + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const categories = [
    { key: 'spring', label: 'Spring Series' },
    { key: 'midnight', label: 'Midnight Blues' },
    { key: 'hues', label: 'In the Hues' },
    { key: 'classique', label: 'Classique' },
  ];

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-slides">
          {heroSlides.map((s, i) => (
            <div
              key={i}
              className={`hero-slide ${i === activeSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${s.img})` }}
            />
          ))}
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="hero-eyebrow">Edition No. 01 — 2026</span>
          <h1 className="hero-title">The Spring<br /><em>Silhouette</em></h1>
          <p className="hero-sub">Crafted for the woman who wears her story.</p>
          <div className="hero-actions">
            <Link to="/collections" className="hero-btn hero-btn--primary">Explore Collection</Link>
            <Link to="/bridal" className="hero-btn hero-btn--ghost">The Bride →</Link>
          </div>
        </div>
        <div className="hero-indicators">
          {heroSlides.map((s, i) => (
            <button
              key={i}
              className={`hero-indicator ${i === activeSlide ? 'active' : ''}`}
              onClick={() => setActiveSlide(i)}
            >
              <span>{s.label}</span>
            </button>
          ))}
        </div>
        <div className="hero-scroll-hint">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {Array(6).fill(['Haute Couture', '·', 'Spring 2026', '·', 'Bespoke', '·', 'Atelier', '·']).flat().map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>

      {/* Intro */}
      <section className="intro-section">
        <div className="intro-left reveal">
          <img src="https://i.pinimg.com/1200x/d0/fe/bd/d0febd55acb756db5362e603c0dd84da.jpg" alt="Atelier" />
        </div>
        <div className="intro-right reveal">
          <span className="section-label">Our Story</span>
          <h2>Where Fashion<br /><em>Meets Poetry</em></h2>
          <div className="divider" style={{ margin: '24px 0' }} />
          <p>AYLIN was born in a sunlit atelier, where the finest silks are hand-selected and every seam tells a story. We believe clothing is not merely worn — it is lived in, remembered, and passed down.</p>
          <p>Each piece is made to order, ensuring a connection between creator and wearer that transcends the transactional.</p>
          <Link to="/atelier" className="text-link">Discover the Atelier →</Link>
        </div>
      </section>

      {/* Collections */}
      <section className="featured-section">
        <div className="featured-header reveal">
          <span className="section-label">Collections</span>
          <h2>The Current Edit</h2>
        </div>
        <div className="collection-tabs reveal">
          {categories.map(c => (
            <button
              key={c.key}
              className={`tab-btn ${activeCategory === c.key ? 'active' : ''}`}
              onClick={() => setActiveCategory(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="products-grid">
          {collectionData[activeCategory].map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="featured-footer reveal">
          <Link to="/collections" className="btn-outline">View All Collections</Link>
        </div>
      </section>

      {/* Bridal Banner */}
      <section className="bridal-banner reveal">
        <div className="bridal-banner__img">
          <img src="https://i.pinimg.com/1200x/05/ae/b0/05aeb0cade44b26af9442367fe195a4e.jpg" alt="Bridal" />
        </div>
        <div className="bridal-banner__content">
          <span className="section-label">Bridal</span>
          <h2>Dresses for<br /><em>The Bride</em></h2>
          <div className="divider" style={{ margin: '24px 0' }} />
          <p>Timeless elegance for your most extraordinary day. Our bridal collection is crafted with the finest laces, silks, and tulles — each gown a once-in-a-lifetime creation.</p>
          <Link to="/bridal" className="btn-dark">Explore Bridal</Link>
        </div>
      </section>

      {/* Lookbook Strip */}
      <section className="lookbook-strip">
        <div className="lookbook-header reveal">
          <span className="section-label">Lookbook</span>
          <h2>Campaign 2026</h2>
          <Link to="/lookbook" className="text-link">View Full Lookbook →</Link>
        </div>
        <div className="lookbook-scroll">
          {lookbookImages.map((l, i) => (
            <div key={i} className="lookbook-img">
              <img src={l.img} alt={l.caption} />
              <span>{l.caption}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Press */}
      <section className="press-section reveal">
        <span className="section-label">As Seen In</span>
        <div className="press-logos">
          {['Vogue', 'Harper\'s Bazaar', 'Elle', 'Tatler', 'W Magazine'].map(p => (
            <span key={p} className="press-name">{p}</span>
          ))}
        </div>
      </section>

      {/* Promise strip */}
      <section className="promise-strip reveal">
        {[
          { icon: '✦', title: 'Made to Order', text: 'Every garment crafted for you' },
          { icon: '◈', title: 'Complimentary Shipping', text: 'On all orders above $5,000' },
          { icon: '◇', title: 'Bespoke Service', text: 'Private styling consultations' },
          { icon: '○', title: 'Sustainable Craft', text: 'Ethically sourced fabrics' },
        ].map(p => (
          <div key={p.title} className="promise-item">
            <span className="promise-icon">{p.icon}</span>
            <h4>{p.title}</h4>
            <p>{p.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
