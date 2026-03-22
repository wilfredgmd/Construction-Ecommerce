import React from 'react';

export default function ProductCard({ product, onProductClick, onAddToCart, wishlistItems = [], onToggleWishlist }) {
  const isWishlisted = wishlistItems.some(item => item.title === product.title);

  return (
    <div className="product-card" onClick={() => onProductClick(product)} style={{ cursor: 'pointer', position: 'relative' }}>
      <button 
        className="wishlist-btn" 
        onClick={(e) => { e.stopPropagation(); if (onToggleWishlist) onToggleWishlist(product); }}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: 'rgba(255, 255, 255, 0.8)',
          border: 'none',
          borderRadius: '50%',
          width: '32px',
          height: '32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: isWishlisted ? '#e11d48' : '#94a3b8',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          zIndex: 10
        }}
        title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        <i className={`${isWishlisted ? 'fas' : 'far'} fa-heart`} style={{ fontSize: '16px', marginTop: '2px' }}></i>
      </button>
      <img src={product.image} alt={product.title} />
      <div className="title">{product.title}</div>
      <div className="rating">
        <i className="fas fa-star"></i>
        <i className="fas fa-star"></i>
        <i className="fas fa-star"></i>
        <i className="fas fa-star"></i>
        <i className="fas fa-star-half-alt"></i> 
        {' '}({product.reviews})
      </div>
      <div className="price">{product.price}</div>
      <button onClick={(e) => { e.stopPropagation(); if (onAddToCart) onAddToCart(product, 1); else onProductClick(product); }}>Add to Cart</button>
    </div>
  );
}
