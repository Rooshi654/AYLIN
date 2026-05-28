import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import './ProductCard.css';

export default function ProductCard({ product, large = false }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedSize, setSelectedSize] = useState('');
  const [showSizes, setShowSizes] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!selectedSize && product.sizes[0] !== 'OS') {
      setShowSizes(true);
      return;
    }
    addToCart(product, selectedSize || product.sizes[0]);
    setShowSizes(false);
  };

  const wishlisted = isWishlisted(product.id);

  return (
    <div className={`product-card ${large ? 'product-card--large' : ''}`}>
      <div className="product-card__img-wrap">
        <img src={product.img} alt={product.name} loading="lazy" />
        {product.tag && <span className="product-card__tag">{product.tag}</span>}

        <button
          className={`product-card__wish ${wishlisted ? 'active' : ''}`}
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
          title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        <div className={`product-card__overlay ${showSizes ? 'show-sizes' : ''}`}>
          {showSizes ? (
            <div className="product-card__sizes">
              <p className="sizes-label">Select a size</p>
              <div className="sizes-grid">
                {product.sizes.map(s => (
                  <button
                    key={s}
                    className={`size-btn ${selectedSize === s ? 'selected' : ''}`}
                    onClick={(e) => { e.stopPropagation(); setSelectedSize(s); }}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                className="add-confirm-btn"
                disabled={!selectedSize}
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
            </div>
          ) : (
            <button className="quick-add-btn" onClick={handleAddToCart}>
              Quick Add
            </button>
          )}
        </div>
      </div>

      <div className="product-card__info">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__price">${product.price.toLocaleString()}</p>
      </div>
    </div>
  );
}
