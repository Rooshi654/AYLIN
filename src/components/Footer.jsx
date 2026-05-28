import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo">AYLIN</div>
          <p className="footer-tagline">Haute couture for the modern woman.<br />Crafted with intention.</p>
          <div className="footer-socials">
            {['Instagram', 'Pinterest', 'TikTok'].map(s => (
              <a key={s} href="#" className="footer-social">{s}</a>
            ))}
          </div>
        </div>

        <div className="footer-links-group">
          <h4>Collections</h4>
          <Link to="/collections">Spring Series</Link>
          <Link to="/collections">Midnight Blues</Link>
          <Link to="/collections">In the Hues</Link>
          <Link to="/collections">Classique</Link>
          <Link to="/bridal">The Bride</Link>
        </div>

        <div className="footer-links-group">
          <h4>Services</h4>
          <Link to="/atelier">Atelier</Link>
          <Link to="/lookbook">Lookbook</Link>
          <a href="#">Custom Orders</a>
          <a href="#">Gift Cards</a>
          <a href="#">Styling Session</a>
        </div>

        <div className="footer-links-group">
          <h4>Help</h4>
          <a href="#">Size Guide</a>
          <a href="#">Shipping & Returns</a>
          <a href="#">Care Guide</a>
          <a href="#">Contact Us</a>
          <a href="#">FAQs</a>
        </div>

        <div className="footer-newsletter">
          <h4>The Aylin Edit</h4>
          <p>Be the first to discover new collections, exclusive offers, and behind-the-scenes moments from the atelier.</p>
          {subscribed ? (
            <p className="newsletter-success">Thank you — you're on the list.</p>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Aylin Haute Couture. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Accessibility</a>
        </div>
      </div>
    </footer>
  );
}
