import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { collectionData } from '../data/products';
import './Collections.css';

const categories = [
  { key: 'spring', label: 'Spring Series', desc: 'Soft florals and airy silhouettes for the season of bloom.' },
  { key: 'midnight', label: 'Midnight Blues', desc: 'Deep hues and sensuous draping for evenings that linger.' },
  { key: 'hues', label: 'In the Hues', desc: 'A celebration of color in its most refined expression.' },
  { key: 'classique', label: 'Classique', desc: 'Timeless silhouettes that transcend every season.' },
];

export default function Collections() {
  const [active, setActive] = useState('spring');
  const [animating, setAnimating] = useState(false);

  const changeCategory = (key) => {
    if (key === active) return;
    setAnimating(true);
    setTimeout(() => { setActive(key); setAnimating(false); }, 350);
  };

  const currentCat = categories.find(c => c.key === active);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="collections-page">
      <div className="page-hero" style={{ backgroundImage: `url(${collectionData[active][0].img})` }}>
        <div className="page-hero__overlay" />
        <div className="page-hero__content">
          <span className="section-label" style={{ color: 'var(--gold-light)' }}>Collections</span>
          <h1>{currentCat.label}</h1>
          <p>{currentCat.desc}</p>
        </div>
      </div>

      <div className="collections-nav">
        {categories.map(c => (
          <button
            key={c.key}
            className={`collections-tab ${active === c.key ? 'active' : ''}`}
            onClick={() => changeCategory(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className={`collections-grid ${animating ? 'fading' : ''}`}>
        {collectionData[active].map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
