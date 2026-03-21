import React, { useState, useEffect, useRef } from 'react';
import LoginModal from './LoginModal';

export default function Header({ cartItems = [], onRemoveItem, onSearch, wishlistItems = [], onRemoveFromWishlist }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchCategory, setSearchCategory] = useState("All Categories");
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginType, setLoginType] = useState('customer');
  const dropdownRef = useRef(null);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlistItems.length;
  const totalAmount = cartItems.reduce((total, item) => total + (parseFloat(item.price?.toString().replace(/[^0-9.]/g, '')) || 0) * item.quantity, 0);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleCategoryChange = (e) => {
    const newCategory = e.target.value;
    setSearchCategory(newCategory);
    if (onSearch) onSearch(searchTerm, newCategory);
  };

  const handleSearchChange = (e) => {
    const newTerm = e.target.value;
    setSearchTerm(newTerm);
    if (onSearch) onSearch(newTerm, searchCategory);
  };

  const handleSearchSubmit = () => {
    if (onSearch) onSearch(searchTerm, searchCategory);
  };

  return (
    <header>
      <div className="logo-container">
        <h1>Construction<span>Ecommerce</span></h1>
      </div>

      <div className="search-container">
        <select value={searchCategory} onChange={handleCategoryChange}>
          <option value="All Categories">All Categories</option>
          <option value="Cement & Aggregates">Cement & Aggregates</option>
          <option value="Steel">Steel &amp; TMT</option>
          <option value="Electricals">Electricals</option>
          <option value="Bricks & Blocks">Bricks &amp; Blocks</option>
          <option value="Power Tools & Equipment">Power Tools &amp; Equipment</option>
        </select>
        <input 
          type="text" 
          placeholder="Search for TMT Bars, Drills, Cement bags..." 
          value={searchTerm}
          onChange={handleSearchChange}
          onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
        />
        <button onClick={handleSearchSubmit}><i className="fas fa-search"></i></button>
      </div>

      <div className="user-actions">
        <div 
          className="action-item" 
          onClick={() => setDropdownOpen(!dropdownOpen)}
          ref={dropdownRef}
        >
          <span>Hello There,</span>
          <span>Login <i className="fas fa-caret-down"></i></span>
          
          <div className={`dropdown-menu ${dropdownOpen ? 'show' : ''}`}>
            <button className="dropdown-btn" onClick={() => { setLoginType('customer'); setLoginModalOpen(true); setDropdownOpen(false); }}>Customer Login</button>
            <button className="dropdown-btn" onClick={() => { setLoginType('seller'); setLoginModalOpen(true); setDropdownOpen(false); }}>Seller Login</button>
          </div>
        </div>

        <div className="cart-container" onClick={() => setWishlistOpen(true)}>
          <i className="fas fa-heart" style={{ position: 'relative' }}>
            {wishlistCount > 0 && (
              <span className="wishlist-count">
                {wishlistCount}
              </span>
            )}
          </i>
          <span style={{ marginLeft: '8px'}}>Wishlist</span>
        </div>

        <div className="cart-container" onClick={() => setCartOpen(true)}>
          <i className="fas fa-shopping-cart" style={{ position: 'relative' }}>
            {cartCount > 0 && (
              <span className="cart-count">
                {cartCount}
              </span>
            )}
          </i>
          <span style={{ marginLeft: '8px' }}>Cart</span>
        </div>
      </div>

      {/* Cart Drawer */}
      <div className={`cart-drawer-overlay ${cartOpen ? 'open' : ''}`} onClick={() => setCartOpen(false)}></div>
      <div className={`cart-drawer ${cartOpen ? 'open' : ''}`}>
        <div className="cart-drawer-header">
           <h2>Your Cart</h2>
           <button className="cart-close-btn" onClick={() => setCartOpen(false)}>
             <i className="fas fa-times"></i>
           </button>
        </div>
        <div className="cart-drawer-content">
          {cartItems.length === 0 ? (
             <div className="empty-cart">
               <i className="fas fa-shopping-basket"></i>
               <p>Your cart is empty.</p>
               <p style={{ fontSize: '14px', color: '#94a3b8' }}>Looks like you haven't added any items yet.</p>
               <button onClick={() => setCartOpen(false)} className="continue-shopping">Continue Shopping</button>
             </div>
          ) : (
             <>
               <div className="cart-items-list">
                 {cartItems.map((item, idx) => (
                   <div key={idx} className="cart-item">
                     <img 
                       src={item.image} 
                       alt={item.title || item.name || 'Product'} 
                       className="cart-item-img"
                     />
                     <div className="cart-item-details">
                       <div className="cart-item-title">
                         {item.title || item.name || 'Unknown Product'}
                       </div>
                       <div className="cart-item-price-qty">
                         <span className="cart-item-qty">Qty: {item.quantity}</span>
                         <span className="cart-item-price">₹{((parseFloat(item.price?.toString().replace(/[^0-9.]/g, '')) || 0) * item.quantity).toFixed(2)}</span>
                       </div>
                     </div>
                     <button className="remove-item-btn" onClick={() => onRemoveItem && onRemoveItem(item.title || item.name)} title="Remove item">
                       <i className="fas fa-trash-alt"></i>
                     </button>
                   </div>
                 ))}
               </div>
               <div className="cart-drawer-footer">
                 <div className="cart-total">
                   <span>Total Amount</span>
                   <span>₹{totalAmount.toFixed(2)}</span>
                 </div>
                 <button className="checkout-btn">Proceed to Checkout</button>
               </div>
             </>
          )}
        </div>
      </div>

      {/* Wishlist Drawer */}
      <div className={`cart-drawer-overlay ${wishlistOpen ? 'open' : ''}`} onClick={() => setWishlistOpen(false)} style={{ zIndex: 1001 }}></div>
      <div className={`cart-drawer ${wishlistOpen ? 'open' : ''}`} style={{ zIndex: 1002 }}>
        <div className="cart-drawer-header">
           <h2>Your Wishlist</h2>
           <button className="cart-close-btn" onClick={() => setWishlistOpen(false)}>
             <i className="fas fa-times"></i>
           </button>
        </div>
        <div className="cart-drawer-content">
          {wishlistItems.length === 0 ? (
             <div className="empty-cart">
               <i className="fas fa-heart"></i>
               <p>Your wishlist is empty.</p>
               <p style={{ fontSize: '14px', color: '#94a3b8' }}>Save items you like here to buy them later.</p>
               <button onClick={() => setWishlistOpen(false)} className="continue-shopping">Browse Products</button>
             </div>
          ) : (
             <>
               <div className="cart-items-list">
                 {wishlistItems.map((item, idx) => (
                   <div key={idx} className="cart-item">
                     <img 
                       src={item.image} 
                       alt={item.title || item.name || 'Product'} 
                       className="cart-item-img"
                     />
                     <div className="cart-item-details">
                       <div className="cart-item-title">
                         {item.title || item.name || 'Unknown Product'}
                       </div>
                       <div className="cart-item-price-qty">
                         <span className="cart-item-price">{item.price}</span>
                       </div>
                     </div>
                     <button className="remove-item-btn" onClick={() => onRemoveFromWishlist && onRemoveFromWishlist(item)} title="Remove from wishlist">
                       <i className="fas fa-trash-alt"></i>
                     </button>
                   </div>
                 ))}
               </div>
             </>
          )}
        </div>
      </div>
      <LoginModal 
        key={loginModalOpen ? 'login-open' : 'login-closed'}
        isOpen={loginModalOpen} 
        onClose={() => setLoginModalOpen(false)} 
        type={loginType} 
      />
    </header>
  );
}
