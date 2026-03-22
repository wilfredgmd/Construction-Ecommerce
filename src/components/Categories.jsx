import React from 'react';
import { CATEGORIES } from '../data';

export default function Categories({ activeCategory, onCategoryClick }) {
  return (
    <div style={{
      backgroundColor: 'var(--white)',
      borderBottom: '1px solid #e2e8f0',
      boxShadow: 'var(--shadow-sm)',
      position: 'relative',
      zIndex: 40
    }}>
      <div className="container" style={{
        display: 'flex',
        overflowX: 'auto',
        gap: '0.5rem',
        padding: '0.5rem 1.5rem',
        scrollBehavior: 'smooth'
      }} ref={el => el && el.classList.add('hide-scrollbar')}>
        {CATEGORIES.map(category => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              onClick={() => onCategoryClick(category.id)}
              style={{
                padding: '0.5rem 1rem',
                whiteSpace: 'nowrap',
                fontWeight: '600',
                fontSize: '0.9rem',
                borderRadius: '9999px',
                color: isActive ? 'var(--black)' : 'var(--dark-grey)',
                backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                transition: 'var(--transition)'
              }}
              onMouseOver={(e) => {
                if (!isActive) e.target.style.backgroundColor = 'var(--light-grey)';
              }}
              onMouseOut={(e) => {
                if (!isActive) e.target.style.backgroundColor = 'transparent';
              }}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
