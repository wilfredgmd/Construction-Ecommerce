import React, { useState } from 'react';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'rgba(0,0,0,0.05)',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 20
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          {/* Image Side */}
          <div style={{ flex: '1 1 400px', backgroundColor: '#f8fafc', padding: '2rem', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img 
              src={product.image} 
              alt={product.name} 
              style={{ width: '100%', maxWidth: '400px', height: 'auto', objectFit: 'contain' }}
            />
          </div>
          
          {/* Details Side */}
          <div style={{ flex: '1 1 400px', padding: '2.5rem' }}>
            <div style={{ color: 'var(--primary-hover)', fontWeight: '600', fontSize: '0.875rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
              {product.categoryId ? product.categoryId.replace('-', ' ') : 'Category'}
            </div>
            
            <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1rem', lineHeight: 1.2 }}>
              {product.name || product.title}
            </h2>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <span style={{ color: '#fbbf24', fontSize: '1.25rem' }}>★★★★★</span>
              <span style={{ fontWeight: '600' }}>{product.rating}</span>
              <a href="#" style={{ color: '#2563eb', textDecoration: 'underline' }}>{product.reviews} reviews</a>
            </div>

            <div style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1.5rem' }}>
              {product.price}
            </div>

            <p style={{ color: 'var(--dark-grey)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
              {product.description}
            </p>

            <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '2rem', display: 'flex', gap: '1rem' }}>
              <div style={{ 
                display: 'flex', 
                border: '1px solid #cbd5e1', 
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
                width: '120px'
              }}>
                <button 
                  style={{ padding: '0.5rem 1rem', background: '#f1f5f9', cursor: 'pointer', border: 'none' }}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >-</button>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '600' }}>{quantity}</div>
                <button 
                  style={{ padding: '0.5rem 1rem', background: '#f1f5f9', cursor: 'pointer', border: 'none' }}
                  onClick={() => setQuantity(quantity + 1)}
                >+</button>
              </div>
              <button style={{
                flex: 1,
                backgroundColor: 'var(--primary)',
                color: 'var(--black)',
                fontWeight: '700',
                fontSize: '1.125rem',
                border: 'none',
                borderRadius: 'var(--radius)',
                cursor: 'pointer',
                transition: 'var(--transition)'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = 'var(--primary-hover)'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'var(--primary)'}
              onClick={() => {
                if (onAddToCart) onAddToCart(product, quantity);
                onClose();
              }}
              >
                Add to Cart
              </button>
            </div>
            
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', fontSize: '0.875rem', color: 'var(--dark-grey)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12l5 5l10 -10"></path></svg>
                In Stock
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="8" width="18" height="12" rx="2"></rect><path d="M7 8V6a5 5 0 0 1 10 0v2"></path></svg>
                Secure Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
