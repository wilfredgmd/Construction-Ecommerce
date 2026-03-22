import React, { useState } from 'react';
import { Routes, Route, useNavigate, useParams, Navigate } from 'react-router-dom';
import OfferBar from './components/OfferBar';
import Header from './components/Header';
import CategoriesNav from './components/CategoriesNav';
import Hero from './components/Hero';
import ProductSection from './components/ProductSection';
import ProductModal from './components/ProductModal';
import Seller from './assets/pages/seller';
import { CEMENT_PRODUCTS, STEEL_PRODUCTS, ELECTRICAL_PRODUCTS, BRICK_PRODUCTS, TOOL_PRODUCTS } from './data';
import './index.css';

const CATEGORY_INFO = [
  { name: 'Cement & Aggregates', slug: 'cement-aggregates', products: CEMENT_PRODUCTS },
  { name: 'Steel', slug: 'steel', products: STEEL_PRODUCTS },
  { name: 'Electricals', slug: 'electricals', products: ELECTRICAL_PRODUCTS },
  { name: 'Bricks & Blocks', slug: 'bricks-blocks', products: BRICK_PRODUCTS },
  { name: 'Power Tools & Equipment', slug: 'power-tools', products: TOOL_PRODUCTS },
];

const slugToCategoryName = Object.fromEntries(CATEGORY_INFO.map(c => [c.slug, c.name]));
const nameToSlug = Object.fromEntries(CATEGORY_INFO.map(c => [c.name, c.slug]));

function App() {

  const [cartItems, setCartItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('All Categories');
  const [wishlistItems, setWishlistItems] = useState([]);

  const navigate = useNavigate();

  const handleToggleWishlist = (product) => {
    setWishlistItems(prev => {
      const exists = prev.find(item => item.title === product.title);
      if (exists) {
        return prev.filter(item => item.title !== product.title);
      }
      return [...prev, product];
    });
  };

  const handleRemoveFromCart = (title) => {
    setCartItems(prev => prev.filter(item => (item.title || item.name) !== title));
  };

  const handleAddToCart = (product, quantity) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.title === product.title);
      if (existingItem) {
        return prev.map(item => 
          item.title === product.title 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const filterProducts = (products, categoryName) => {
    if (searchCategory !== 'All Categories' && searchCategory !== categoryName) {
      return [];
    }
    if (!searchQuery) return products;

    const q = searchQuery.toLowerCase();
    return products.filter(p => 
      (p.title && p.title.toLowerCase().includes(q)) || 
      (p.name && p.name.toLowerCase().includes(q))
    );
  };

  const handleCategorySelect = (categoryName) => {
    setSearchCategory(categoryName);

  if (categoryName === 'All Categories') {
    navigate('/');
    return;
  }

  const selectedSlug = nameToSlug[categoryName];

  if (selectedSlug) {
    navigate('/'); // stay on homepage

    setTimeout(() => {
      const el = document.getElementById(selectedSlug);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100); // wait for DOM render
  }
};

  const homeSections = CATEGORY_INFO.map(cat => {
    const products = filterProducts(cat.products, cat.name);
    return { ...cat, products };
  });

  const hasAnyHomeResults = homeSections.some(section => section.products.length > 0);

  const CategoryPage = () => {
    const { slug } = useParams();
    const categoryName = slugToCategoryName[slug];

    if (!categoryName) {
      return <Navigate to="/" replace />;
    }

    const categoryInfo = CATEGORY_INFO.find(c => c.name === categoryName);
    const products = filterProducts(categoryInfo.products, categoryName);

    return (
      <main className="main-content">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div>
            <h2 style={{ margin: 0 }}>{categoryName}</h2>
            <p style={{ margin: '8px 0 0', color: '#6b7280' }}>Showing products for {categoryName} only.</p>
          </div>
          <button type="button" className="category-back" onClick={() => navigate('/')}>← Back to Store</button>
        </div>

        {products.length > 0 ? (
          <ProductSection
            id={slug}
            title={categoryName}
            products={products}
            onProductClick={setSelectedProduct}
            onAddToCart={handleAddToCart}
            wishlistItems={wishlistItems}
            onToggleWishlist={handleToggleWishlist}
            isGrid={true}
          />
        ) : (
          <div className="no-results" style={{ padding: '60px 20px', textAlign: 'center', color: '#64748b' }}>
            <h2>No matching products found</h2>
            <p>Try clearing your search term or switching categories.</p>
          </div>
        )}
      </main>
    );
  };
  

  const HomePage = () => (
    <main className="main-content">
      {homeSections.map(section => (
        section.products.length > 0 && (
          <ProductSection
            key={section.slug}
            id={section.slug}
            title={section.name}
            products={section.products}
            onProductClick={setSelectedProduct}
            onAddToCart={handleAddToCart}
            wishlistItems={wishlistItems}
            onToggleWishlist={handleToggleWishlist}
            isGrid={searchCategory !== 'All Categories'}
          />
        )
      ))}

      {!hasAnyHomeResults && (
        <div className="no-results" style={{ padding: '60px 20px', textAlign: 'center', color: '#64748b' }}>
          <h2>No matching products found</h2>
          <p>Try adjusting your search or selecting a different category.</p>
        </div>
      )}
    </main>
  );

  return (
    <Routes>
      <Route path="/seller/*" element={<Seller />} />
      <Route path="/*" element={
        <>
          <OfferBar />
          <Header 
            cartItems={cartItems}
            onRemoveItem={handleRemoveFromCart}
            wishlistItems={wishlistItems}
            onRemoveFromWishlist={handleToggleWishlist}
            onSearch={(term, category) => {
              setSearchQuery(term);
              setSearchCategory(category);
            }}
          />
          <CategoriesNav onSelectCategory={handleCategorySelect} />
          <Hero />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          {selectedProduct && (
            <ProductModal
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
              onAddToCart={handleAddToCart}
            />
          )}
        </>
      } />
    </Routes>
  );
}

export default App;
