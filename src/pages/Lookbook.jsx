import React, { useEffect, useState } from 'react';
import { lookbookImages } from '../data/products';
import './Lookbook.css';

const allImages = [
  ...lookbookImages,
  { img: "https://i.pinimg.com/1200x/f4/4a/55/f44a55cc49622aa169338934f7757afe.jpg", caption: "The Bride" },
  { img: "https://i.pinimg.com/1200x/bf/03/6f/bf036f522102f55bc77a49cedc343613.jpg", caption: "Sage Dreams" },
  { img: "https://i.pinimg.com/736x/85/23/98/85239833f3538d00c600b4038cc7a3b8.jpg", caption: "Mello Drama" },
  { img: "https://i.pinimg.com/1200x/da/06/c7/da06c7169cec3786a4a1c02e89712f6e.jpg", caption: "Classique" },
  { img: "https://i.pinimg.com/736x/07/24/7f/07247ff697d5fd681b8bdb6db3d83a0e.jpg", caption: "Floral Study" },
  { img: "https://i.pinimg.com/1200x/a2/ff/ad/a2ffad6544d1e3ea5d0e09ab1fde5b59.jpg", caption: "Midnight" },
];

export default function Lookbook() {
  const [lightbox, setLightbox] = useState(null);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const close = () => setLightbox(null);
  const prev = () => setLightbox(p => (p - 1 + allImages.length) % allImages.length);
  const next = () => setLightbox(p => (p + 1) % allImages.length);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <div className="lookbook-page">
      <div className="lookbook-page-hero">
        <div className="lookbook-page-hero__overlay" />
        <div className="lookbook-page-hero__content">
          <span className="section-label" style={{ color: 'var(--gold-light)' }}>Editorial</span>
          <h1>Campaign<br /><em>2026</em></h1>
          <p>A visual journey through the world of Aylin.</p>
        </div>
      </div>

      <div className="lookbook-masonry">
        {allImages.map((img, i) => (
          <div
            key={i}
            className={`masonry-item masonry-item--${(i % 3) + 1}`}
            onClick={() => setLightbox(i)}
          >
            <img src={img.img} alt={img.caption} loading="lazy" />
            <div className="masonry-caption">
              <span>{img.caption}</span>
            </div>
          </div>
        ))}
      </div>

      {lightbox !== null && (
        <div className="lightbox" onClick={close}>
          <button className="lightbox__close" onClick={close}>✕</button>
          <button className="lightbox__prev" onClick={(e) => { e.stopPropagation(); prev(); }}>‹</button>
          <div className="lightbox__img-wrap" onClick={e => e.stopPropagation()}>
            <img src={allImages[lightbox].img} alt={allImages[lightbox].caption} />
            <p className="lightbox__caption">{allImages[lightbox].caption}</p>
          </div>
          <button className="lightbox__next" onClick={(e) => { e.stopPropagation(); next(); }}>›</button>
        </div>
      )}
    </div>
  );
}
