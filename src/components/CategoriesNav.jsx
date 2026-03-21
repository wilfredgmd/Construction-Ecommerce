import React from 'react';

export default function CategoriesNav({ onSelectCategory }) {
  return (
    <nav className="categories-nav">
      <a href="#" onClick={(e) => { e.preventDefault(); onSelectCategory('All Categories'); }}><i className="fas fa-bars"></i> All</a>
      <a href="#" onClick={(e) => { e.preventDefault(); onSelectCategory('Cement & Aggregates'); }}>Cement & Sand</a>
      <a href="#" onClick={(e) => { e.preventDefault(); onSelectCategory('Steel'); }}>Steel & TMT Bars</a>
      <a href="#" onClick={(e) => { e.preventDefault(); onSelectCategory('Bricks & Blocks'); }}>Bricks & Blocks</a>
      <a href="#" onClick={(e) => { e.preventDefault(); onSelectCategory('Power Tools & Equipment'); }}>Power Tools</a>
      <a href="#" onClick={(e) => { e.preventDefault(); onSelectCategory('Electricals'); }}>Electricals</a>
    </nav>
  );
}
