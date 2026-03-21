import React from 'react';
import ProductCard from './ProductCard';
import { CATEGORIES, PRODUCTS } from '../data';

export default function Products({ onProductClick, categoryRefs }) {
  return (
    <div style={{ padding: '3rem 0', backgroundColor: 'var(--light-grey)' }}>
      <div className="container">
        {CATEGORIES.map(category => {
          const categoryProducts = PRODUCTS.filter(p => p.categoryId === category.id);
          if (categoryProducts.length === 0) return null;

          return (
            <div 
              key={category.id} 
              id={`category-${category.id}`}
              ref={(el) => (categoryRefs.current[category.id] = el)}
              style={{ marginBottom: '3rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.5rem' }}>
                <h2 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: 'var(--black)'
                }}>
                  {category.name}
                </h2>
                <a href="#" style={{
                  color: 'var(--primary-hover)',
                  fontWeight: '600',
                  fontSize: '0.875rem'
                }}>
                  See All →
                </a>
              </div>
              
              {/* Horizontal Scroll Container */}
              <div 
                className="hide-scrollbar"
                style={{
                  display: 'flex',
                  gap: '1.5rem',
                  overflowX: 'auto',
                  paddingBottom: '1rem',
                  scrollSnapType: 'x mandatory'
                }}
              >
                {categoryProducts.map(product => (
                  <div key={product.id} style={{ scrollSnapAlign: 'start' }}>
                    <ProductCard product={product} onClick={onProductClick} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
