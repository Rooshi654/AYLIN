import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import './Wishlist.css';

export default function Wishlist() {
  const { wishlist } = useStore();

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <span className="section-label">Saved</span>
        <h1>My <em>Wishlist</em></h1>
        <p>{wishlist.length} {wishlist.length === 1 ? 'piece' : 'pieces'} saved</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="wishlist-empty">
          <div className="wishlist-empty__icon">♡</div>
          <h2>Your Wishlist is Empty</h2>
          <p>Save pieces you love by clicking the heart icon on any product.</p>
          <Link to="/collections" className="btn-dark" style={{ display: 'inline-block', marginTop: '32px' }}>Browse Collections</Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
