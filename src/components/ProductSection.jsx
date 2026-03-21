import React, { useRef } from 'react';
import ProductCard from './ProductCard';

export default function ProductSection({ id, title, products, onProductClick, onAddToCart, wishlistItems = [], onToggleWishlist, isGrid }) {
  const rowRef = useRef(null);

  const scrollRow = (amount) => {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <section className="product-section" id={id}>
      <h3>{title}</h3>
      <div className="row-wrapper">
        {!isGrid && (
          <button className="scroll-btn scroll-left" onClick={() => scrollRow(-300)}>
            <i className="fas fa-chevron-left"></i>
          </button>
        )}
        <div 
          className="product-row" 
          id={`{id}-row`} 
          ref={rowRef}
          style={isGrid ? { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 240px)', justifyContent: 'center', overflowX: 'visible', gap: '25px', padding: '20px 0' } : {}}
        >
          {products.map((product, idx) => (
            <ProductCard key={idx} product={product} onProductClick={onProductClick} onAddToCart={onAddToCart} wishlistItems={wishlistItems} onToggleWishlist={onToggleWishlist} />
          ))}
        </div>
        {!isGrid && (
          <button className="scroll-btn scroll-right" onClick={() => scrollRow(300)}>
            <i className="fas fa-chevron-right"></i>
          </button>
        )}
      </div>
    </section>
  );
}
