import React, { useState, useEffect, useRef } from 'react';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { Link, useLocation } from 'react-router-dom';
import './seller.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const initialProducts = [
    { id: 1, name: 'Heavy Duty Concrete Mixer', gst: '22AAAAA0000A1Z5', desc: 'Commercial grade 200L mixer for large sites.', price: 1200.00, discount: 5, stock: 15, sales: 124, icon: '🏗️', publishDate: '12 Jan 2024', wishlist: 45 },
    { id: 2, name: 'Safety Helmet with LED', gst: '22BBBBB1111B2Z6', desc: 'Standard safety gear with rechargeable headlamp.', price: 45.00, discount: 0, stock: 85, sales: 102, icon: '👷', publishDate: '15 Jan 2024', wishlist: 12 },
    { id: 3, name: 'Premium Red Clay Bricks', gst: '22CCCCC2222C3Z7', desc: 'High-strength fired clay bricks. Price per 1000 units.', price: 850.00, discount: 10, stock: 5000, sales: 76, icon: '🧱', publishDate: '20 Jan 2024', wishlist: 89 },
    { id: 4, name: 'Electric Hammer Drill', gst: '22DDDDD3333D4Z8', desc: '1500W percussion drill for masonry.', price: 189.00, discount: 15, stock: 4, sales: 45, icon: '⚡', publishDate: '05 Feb 2024', wishlist: 34 }
];

const initialOrders = [
    { id: '#ORD-9281', customer: 'BuildTech Solutions', product: 'Concrete Mixer', amount: 1140.00, status: 'Delivered', date: 'Oct 24, 2023' },
    { id: '#ORD-9282', customer: 'City Infra Group', product: 'Premium Bricks (x10)', amount: 8500.00, status: 'Pending', date: 'Oct 25, 2023' },
    { id: '#ORD-9283', customer: 'Global Hardware', product: 'Electric Drill', amount: 160.65, status: 'Faulty', date: 'Oct 25, 2023' },
    { id: '#ORD-9284', customer: 'John Builders', product: 'Safety Helmets (x5)', amount: 225.00, status: 'Returned', date: 'Oct 26, 2023' },
    { id: '#ORD-9285', customer: 'Skyline Arches', product: 'Concrete Mixer', amount: 1140.00, status: 'Delivered', date: 'Oct 26, 2023' },
    { id: '#ORD-9286', customer: 'Metro Parks', product: 'Premium Bricks (x5)', amount: 4250.00, status: 'Pending', date: 'Oct 27, 2023' },
];

const initialCustomers = [
    { id: 1, name: 'BuildTech Solutions', mostBought: 'Concrete Mixer', avgQty: 2, offerPurchases: 18, regularPurchases: 5, feedback: '4.5/5 - Great quality.', avatar: 'https://ui-avatars.com/api/?name=BuildTech+Solutions&background=e0e7ff&color=3730a3' },
    { id: 2, name: 'City Infra Group', mostBought: 'Premium Red Clay Bricks', avgQty: 5000, offerPurchases: 45, regularPurchases: 10, feedback: '5.0/5 - Delivered on time.', avatar: 'https://ui-avatars.com/api/?name=City+Infra&background=dcfce7&color=166534' },
    { id: 3, name: 'Global Hardware', mostBought: 'Electric Hammer Drill', avgQty: 15, offerPurchases: 8, regularPurchases: 22, feedback: '3.5/5 - Drill bits wear fast.', avatar: 'https://ui-avatars.com/api/?name=Global+Hardware&background=fee2e2&color=991b1b' },
    { id: 4, name: 'John Builders', mostBought: 'Safety Helmet with LED', avgQty: 50, offerPurchases: 30, regularPurchases: 12, feedback: '4.0/5 - Good battery life.', avatar: 'https://ui-avatars.com/api/?name=John+Builders&background=fef3c7&color=92400e' }
];

export default function App() {
  const location = useLocation();
  const regData = location.state || {};
  const isNewUser = !!regData.isNewRegistration;

  const [activeTab, setActiveTab] = useState(isNewUser ? 'profile' : 'overview');
  const [products, setProducts] = useState(initialProducts);
  const [orders] = useState(initialOrders);
  const [customers] = useState(initialCustomers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [productTab, setProductTab] = useState('All');
  const [paymentTab, setPaymentTab] = useState('Receive Transaction');
  const [paymentGraphTimeframe, setPaymentGraphTimeframe] = useState('monthly');
  const [discounts, setDiscounts] = useState([]);

  const [images, setImages] = useState(Array(5).fill(null));
  const [sellerInfo, setSellerInfo] = useState({
    name: regData.username || 'User',
    company: 'Company Name',
    email: regData.email || 'user@example.com',
    phone: 'Number here',
    address: 'Address here'
  });
  const [profileDocs, setProfileDocs] = useState({
    profile: null,
    aadhar: null,
    pan: null,
    trade: null,
    registration: null,
    certificates: null
  });

  const handleDocUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProfileDocs(prev => ({ ...prev, [type]: { url, name: file.name } }));
    }
  };
  const [activeSlot, setActiveSlot] = useState(null);
  const fileInputRef = useRef(null);
  const [activeOverviewCard, setActiveOverviewCard] = useState(0);

  const sortedProducts = [...products].sort((a, b) => b.sales - a.sales);
  const topSelling = sortedProducts[0];
  const leastSelling = sortedProducts[sortedProducts.length - 1];

  let delivered = 0, pending = 0, returned = 0, faulty = 0;
  orders.forEach(o => {
      if(o.status === 'Delivered') delivered++;
      if(o.status === 'Pending') pending++;
      if(o.status === 'Returned') returned++;
      if(o.status === 'Faulty') faulty++;
  });

  const chartData = {
      labels: ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
      datasets: [
          { label: 'Revenue', data: [3500, 2000, 5000, 3000, 4800, 3800, 5200, 3500], borderColor: "#77aada", borderWidth: 2.5, tension: 0.4, pointRadius: 0, fill: false },
          { label: 'Order Volume', data: [1500, 1800, 2800, 2800, 3200, 2500, 2800, 4500], borderColor: "#ffcc00", borderWidth: 2.5, tension: 0.4, pointRadius: 0, fill: false, borderDash: [5, 5] }
      ]
  };
  
  const chartOptions = {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
          x: { grid: { display: false }, ticks: { color: 'var(--text-dark)', opacity: 0.7 } },
          y: { ticks: { color: 'var(--text-dark)', opacity: 0.7, callback: v => '₹' + (v >= 1000 ? (v/1000) + 'k' : v) }, grid: { color: 'var(--bg-gray)' } }
      }
  };

  const getPaymentChartData = () => {
      switch(paymentGraphTimeframe) {
          case 'weekly': return { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], datasets: [{ label: 'Payments', data: [500, 800, 1200, 900, 1500, 2000, 1100], borderColor: "#635BFF", backgroundColor: "#635BFF20", borderWidth: 2.5, tension: 0.4, pointRadius: 0 }] };
          case 'annual': return { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], datasets: [{ label: 'Payments', data: [12000, 15000, 14000, 18000, 22000, 20000, 25000, 23000, 28000, 26000, 31000, 35000], borderColor: "#635BFF", backgroundColor: "#635BFF20", borderWidth: 2.5, tension: 0.4, pointRadius: 0 }] };
          case 'monthly': default: return { labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], datasets: [{ label: 'Payments', data: [3500, 4200, 3800, 5000], borderColor: "#635BFF", backgroundColor: "#635BFF20", borderWidth: 2.5, tension: 0.4, pointRadius: 0 }] };
      }
  };

  const handleOpenModal = (product = null) => {
    setEditProduct(product);
    if (product?.images) {
      // Load existing images into exactly 5 slots
      const slots = [...product.images];
      while (slots.length < 5) slots.push(null);
      setImages(slots.slice(0, 5));
    } else {
      setImages(Array(5).fill(null));
    }
    setActiveTab('add-product');
  };

  const handleCloseModal = () => {
    setActiveTab('products');
    setEditProduct(null);
    setImages(Array(5).fill(null));
  };

  const handleDeleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleSlotClick = (index) => {
    setActiveSlot(index);
    fileInputRef.current.click();
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
      reader.onload = (event) => {
        setImages(prev => {
          const newImages = [...prev];
          newImages[activeSlot] = event.target.result;
          return newImages;
        });
        e.target.value = null; // reset input so same file can be uploaded again if needed
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = (e, index) => {
    e.stopPropagation();
    setImages(prev => {
      const newImages = [...prev];
      newImages[index] = null;
      return newImages;
    });
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    
    // Filter out null slots to get only uploaded images
    const validImages = images.filter(Boolean);
    if (validImages.length === 0) {
        alert("Please upload at least 1 image.");
        return;
    }

    const fd = new FormData(e.target);
    const customId = fd.get('custom_id')?.trim();
    
    if (!customId) {
        alert("SKU ID is required.");
        return;
    }
    if (customId.length < 8 || customId.length > 16) {
        alert("SKU ID must be between 8 and 16 characters.");
        return;
    }
    if (customId.startsWith('0')) {
        alert("SKU ID must not start with '0'.");
        return;
    }
    if (/[O0I1l]/.test(customId)) {
        alert("SKU ID must not contain ambiguous characters (O, 0, I, 1, l).");
        return;
    }
    if (!/^[A-Z0-9\-_]+$/.test(customId)) {
        alert("SKU ID must contain only uppercase letters, numbers, hyphens (-), or underscores (_). No spaces or special characters.");
        return;
    }
    if (!/[A-Z]/.test(customId) || !/[2-9]/.test(customId)) {
        alert("SKU ID must contain a mix of letters and numbers.");
        return;
    }
    
    const isDuplicate = products.some(p => String(p.id) === customId && (!editProduct || String(editProduct.id) !== customId));
    if (isDuplicate) {
        alert("SKU ID must be unique. This SKU is already in use.");
        return;
    }

    const id = customId; // Hard requirement now through HTML required attr
    
    const newProd = {
      id,
      gst: fd.get('gst').toUpperCase(),
      name: fd.get('name'),
      desc: fd.get('desc'),
      price: parseFloat(fd.get('price')),
      discount: parseFloat(fd.get('discount') || 0),
      stock: parseInt(fd.get('stock')),
      images: validImages, // ✅ store all valid images
      thumbnail: validImages[0], // ✅ first valid image
      icon: editProduct ? editProduct.icon : '🏗️', // fallback
      sales: editProduct ? editProduct.sales : 0,
      publishDate: editProduct ? editProduct.publishDate : new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      wishlist: editProduct ? editProduct.wishlist : 0
    };

    if (editProduct) {
      setProducts(products.map(p => p.id === id ? newProd : p));
    } else {
      setProducts([newProd, ...products]);
    }
    handleCloseModal();
  };

  const renderIcon = (iconStr) => {
    if (iconStr.startsWith('http') || iconStr.startsWith('data:')) {
        return <img src={iconStr} className="w-8 h-8 object-cover rounded" alt="icon" />;
    }
    return iconStr;
  };

  return (
    <div className="flex h-[100vh] w-full overflow-hidden text-[#111827]">
      {/* Reduced sidebar width from 280px to 220px to save space */}
      <aside className="w-[220px] bg-[var(--primary-bg)] h-full flex flex-col border-r border-[#142b42] flex-shrink-0">
        <div className="h-24 flex items-center px-6">
            <span className="text-base font-bold tracking-tight text-[var(--text-light)]">Construction<br/>Ecommerce</span>
        </div>
        <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto" id="sidebar-nav">
            {[
                { id: 'overview', icon: 'ph-squares-four', label: 'Overview', fill: true },
                { id: 'products', icon: 'ph-package', label: 'Products' },
                { id: 'discount', icon: 'ph-percent', label: 'Discount' },
                { id: 'customers', icon: 'ph-users', label: 'Customer' },
                { id: 'location', icon: 'ph-map-pin', label: 'Location' },
                { id: 'orders', icon: 'ph-shopping-bag', label: 'Orders' },
                { id: 'payment', icon: 'ph-credit-card', label: 'Payment' },
                { id: 'support', icon: 'ph-question', label: 'Help & Support', mt: true }
            ].map(item => (
                <button 
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`nav-link w-full flex items-center px-4 py-3 rounded-xl transition-all border text-left ${item.mt ? 'mt-4' : 'mb-1'} ${activeTab === item.id ? 'active border-[#ffcc00] text-white' : 'border-transparent text-[var(--text-light)] opacity-70 hover:opacity-100 hover:text-white'}`}
                >
                    <i className={`${item.fill && activeTab === item.id ? 'ph-fill' : 'ph'} ${item.icon} text-xl mr-4`}></i>
                    <span className="font-medium">{item.label}</span>
                </button>
            ))}
        </nav>

        <div className="p-6 border-[var(--secondary-bg)]">
            <Link to="/" className="flex items-center no-underline text-[var(--text-light)] opacity-70 hover:opacity-100 hover:text-[var(--accent-color)] cursor-pointer transition-colors px-2">
                <i className="ph ph-house text-xl mr-4"></i>
                <span className="font-medium text-sm">Go to Homepage</span>
            </Link>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-24 px-8 flex items-center justify-between flex-shrink-0 bg-[var(--primary-bg)] border-b border-[var(--secondary-bg)]">
            <div className="relative w-[400px]">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <i className="ph ph-magnifying-glass text-[var(--text-light)] opacity-70 text-lg"></i>
                </div>
                <input type="text" placeholder="Search orders, products..." className="w-full pl-11 pr-4 py-3 bg-[var(--secondary-bg)] text-[var(--text-light)] border-none rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-[var(--accent-color)] shadow-sm placeholder-[#eaeded]" />
            </div>

            <div className="flex items-center cursor-pointer text-[var(--text-light)] hover:opacity-80 transition-opacity" onClick={() => setActiveTab('profile')}>
                <img src={profileDocs.profile?.url || "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"} alt="Profile" className="w-10 h-10 rounded-full object-cover" />
                <div className="ml-3 mr-4">
                    <p className="text-sm font-semibold leading-tight text-[var(--text-light)]">{sellerInfo.name}</p>
                    <p className="text-[11px] opacity-70">Seller Account</p>
                </div>
                <i className="ph ph-caret-down text-[var(--text-light)] opacity-70 text-sm"></i>
            </div>
        </header>

        <div id="content-container" className="flex-1 overflow-y-auto px-8 pb-8 pt-8">
            
            {activeTab === 'overview' && (
              <div id="section-overview" className="section-content space-y-6">
                  <div>
                      <h1 className="text-[28px] font-medium text-[var(--text-dark)] tracking-tight">Welcome back, {sellerInfo.name}!</h1>
                      <p className="text-sm opacity-70 text-[var(--text-dark)] mt-1">Here's Your Current Sales Overview</p>
                  </div>

                  <div className="grid grid-cols-3 gap-6" onMouseLeave={() => setActiveOverviewCard(0)}>
                      {[
                        { title: "This month", icon: "ph-trend-up", value: "₹ 12,482.00", trend: "+ 12%", trendIcon: "ph-trend-up", trendClass: "text-[var(--accent-color)]", desc: "vs previous month" },
                        { title: "Total Orders", icon: "ph-receipt", value: "2,107", trend: "- 2%", trendIcon: "ph-trend-down", trendClass: "text-red-500", desc: "Past one month" },
                        { title: "Lifetime Value", icon: "ph-wallet", value: "₹ 64,530", trend: "+ 12%", trendIcon: "ph-trend-up", trendClass: "text-green-500", desc: "Past one month" },
                        { title: "Active Orders/Monthly", icon: "ph-hourglass", value: "12%", trend: "+ 12%", trendIcon: "ph-trend-up", trendClass: "text-green-500", desc: "Past one month" },
                        { title: "Completed Orders", icon: "ph-check-circle", value: "100", trend: null, desc: "Overall completed orders" },
                        { title: "Reviews Received", icon: "ph-star", value: "175", trend: null, desc: "Overall reviews received" }
                      ].map((card, idx) => {
                          const isActive = activeOverviewCard === idx;
                          return (
                              <div key={idx} onMouseEnter={() => setActiveOverviewCard(idx)} className={`rounded-[20px] p-6 relative shadow-lg transition-all duration-300 cursor-pointer ${isActive ? 'bg-[var(--secondary-bg)] text-[var(--text-light)] border-transparent scale-[1.02]' : 'bg-[var(--text-light)] border border-[var(--bg-gray)]'}`}>
                                  <div className="flex justify-between items-start">
                                      <h3 className={`text-sm font-medium ${isActive ? 'opacity-80' : 'opacity-70 text-[var(--text-dark)]'}`}>{card.title}</h3>
                                      <div className={`rounded-lg p-1.5 flex items-center justify-center ${isActive ? 'bg-[var(--text-light)]' : 'bg-[var(--bg-gray)] border border-gray-100'}`}>
                                          <i className={`ph ${card.icon} text-[var(--primary-bg)] text-lg`}></i>
                                      </div>
                                  </div>
                                  <div className="mt-4"><span className={`text-3xl font-bold tracking-tight ${isActive ? 'text-[var(--text-light)]' : 'text-[var(--price-color)]'}`}>{card.value}</span></div>
                                  <div className="mt-4 flex items-center text-xs">
                                      {card.trend && <span className={`${card.trendClass} flex items-center font-medium`}><i className={`ph ${card.trendIcon} mr-1`}></i> {card.trend}</span>}
                                      <span className={`${card.trend ? 'ml-2' : ''} ${isActive ? 'opacity-60' : 'opacity-60 text-[var(--text-dark)]'}`}>{card.desc}</span>
                                  </div>
                              </div>
                          );
                      })}
                  </div>

                  <div className="grid grid-cols-3 gap-6">
                      <div className="col-span-2 flex flex-col gap-6">
                          <div className="bg-[var(--text-light)] rounded-[20px] p-6 shadow-sm border border-[var(--bg-gray)]">
                              <div className="flex justify-between items-center mb-6">
                                  <h2 className="text-base font-semibold text-[var(--text-dark)]">Sales Overview</h2>
                                  <div className="flex items-center space-x-6">
                                      <div className="flex items-center space-x-4 text-xs font-medium text-[var(--text-dark)] opacity-70">
                                          <div className="flex items-center"><span className="w-2 h-2 rounded-full mr-2" style={{backgroundColor: "#77aada"}}></span>Revenue</div>
                                          <div className="flex items-center"><span className="w-2 h-2 rounded-full mr-2" style={{backgroundColor: 'var(--accent-color)'}}></span>Order Volume</div>
                                      </div>
                                  </div>
                              </div>
                              <div className="h-[240px] w-full">
                                <Line data={chartData} options={chartOptions}/>
                              </div>
                          </div>

                          <div className="bg-[var(--text-light)] rounded-[20px] p-6 shadow-sm border border-[var(--bg-gray)]">
                              <div className="flex justify-between items-center mb-6">
                                  <h2 className="text-base font-semibold text-[var(--text-dark)]">Payment Report</h2>
                                  <div className="flex bg-[var(--bg-gray)] rounded-lg p-1">
                                      <button onClick={() => setPaymentGraphTimeframe('weekly')} className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all border-none cursor-pointer ${paymentGraphTimeframe === 'weekly' ? 'bg-[var(--text-light)] text-[var(--text-dark)] shadow-sm' : 'bg-transparent text-[var(--text-dark)] opacity-60'}`}>Weekly</button>
                                      <button onClick={() => setPaymentGraphTimeframe('monthly')} className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all border-none cursor-pointer ${paymentGraphTimeframe === 'monthly' ? 'bg-[var(--text-light)] text-[var(--text-dark)] shadow-sm' : 'bg-transparent text-[var(--text-dark)] opacity-60'}`}>Monthly</button>
                                      <button onClick={() => setPaymentGraphTimeframe('annual')} className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all border-none cursor-pointer ${paymentGraphTimeframe === 'annual' ? 'bg-[var(--text-light)] text-[var(--text-dark)] shadow-sm' : 'bg-transparent text-[var(--text-dark)] opacity-60'}`}>Annual</button>
                                  </div>
                              </div>
                              <div className="h-[240px] w-full">
                                <Line data={getPaymentChartData()} options={chartOptions}/>
                              </div>
                          </div>
                      </div>

                      <div className="flex flex-col gap-6">
                          <div className="bg-[var(--text-light)] rounded-[20px] p-6 shadow-sm border border-[var(--bg-gray)] h-fit">
                              <div className="flex justify-between items-center mb-6">
                                  <h2 className="text-base font-semibold text-[var(--text-dark)]">Inventory Status</h2>
                              </div>
                              <div className="space-y-6">
                                  {products.slice(0, 3).map(p => (
                                      <div key={p.id} className="flex justify-between items-center">
                                          <div className="flex items-center">
                                              <div className="w-12 h-12 bg-[var(--bg-gray)] rounded-xl flex items-center justify-center mr-4">
                                                  {p.thumbnail ? (
                                                      <img src={p.thumbnail} className="w-12 h-12 object-cover rounded-xl" alt="thumbnail" />
                                                  ) : (
                                                      <span className="text-2xl">{p.icon.startsWith('http') ? '📸' : p.icon}</span>
                                                  )}
                                              </div>
                                              <div>
                                                  <p className="text-sm font-semibold text-[var(--text-dark)]">{p.name}</p>
                                                  <p className="text-xs opacity-60 mt-0.5 text-[var(--text-dark)]">{p.sales} Sold • {p.stock} units left</p>
                                              </div>
                                          </div>
                                      </div>
                                  ))}
                              </div>
                          </div>

                          <div className="bg-[var(--text-light)] rounded-[20px] p-6 shadow-sm border border-[var(--bg-gray)] h-fit">
                              <div className="flex justify-between items-center mb-6">
                                  <h2 className="text-base font-semibold text-[var(--text-dark)]">Recent Reviews</h2>
                              </div>
                              <div className="space-y-4">
                                  <div className="flex flex-col gap-2 pb-4 border-b border-[var(--bg-gray)]">
                                      <div className="flex justify-between items-center">
                                          <span className="text-sm font-semibold text-[var(--text-dark)]">BuildTech Solutions</span>
                                          <span className="flex text-yellow-500 text-[10px]"><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-half ph-star-half"></i></span>
                                      </div>
                                      <p className="text-xs opacity-70 text-[var(--text-dark)] leading-relaxed">"Great quality mixer, fast delivery to the construction site."</p>
                                  </div>
                                  <div className="flex flex-col gap-2">
                                      <div className="flex justify-between items-center">
                                          <span className="text-sm font-semibold text-[var(--text-dark)]">City Infra Group</span>
                                          <span className="flex text-yellow-500 text-[10px]"><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i><i className="ph-fill ph-star"></i></span>
                                      </div>
                                      <p className="text-xs opacity-70 text-[var(--text-dark)] leading-relaxed">"These premium bricks were perfectly intact. Extremely satisfied."</p>
                                  </div>
                              </div>
                              <div className="mt-4 pt-4 border-t border-[var(--bg-gray)]">
                                  <button className="w-full text-xs font-semibold text-[var(--button-bg)] bg-transparent border-none cursor-pointer hover:underline text-center">View All Reviews</button>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
            )}

            {activeTab === 'products' && (
              <div id="section-products" className="section-content space-y-6">
                  <div className="flex justify-between items-center">
                      <div>
                          <h1 className="text-[28px] font-medium tracking-tight text-[var(--text-dark)]">Product Management</h1>
                          <p className="text-sm mt-1 opacity-70 text-[var(--text-dark)]">Track inventory, sales performance, and stock levels.</p>
                      </div>
                      <button onClick={() => handleOpenModal()} className="bg-[var(--button-bg)] text-[var(--text-dark)] px-6 py-3 rounded-xl font-medium flex items-center hover:bg-[var(--button-hover)] transition-colors border-none cursor-pointer">
                          <i className="ph ph-plus mr-2 text-[var(--text-dark)] text-lg"></i> Add Product
                      </button>
                  </div>

                  <div className="flex gap-6 border-b border-[var(--bg-gray)] mt-2">
                      <button onClick={() => setProductTab('All')} className={`bg-transparent border-none cursor-pointer pb-3 px-2 text-[15px] ${productTab === 'All' ? 'text-[var(--text-dark)] font-bold border-b-2 border-solid border-[var(--accent-color)]' : 'text-[var(--text-dark)] opacity-60 font-medium hover:opacity-100 transition-opacity'}`}>All</button>
                      <button onClick={() => setProductTab('Published')} className={`bg-transparent border-none cursor-pointer pb-3 px-2 text-[15px] ${productTab === 'Published' ? 'text-[var(--text-dark)] font-bold border-b-2 border-solid border-[var(--accent-color)]' : 'text-[var(--text-dark)] opacity-60 font-medium hover:opacity-100 transition-opacity'}`}>Published</button>
                      <button onClick={() => setProductTab('Draft')} className={`bg-transparent border-none cursor-pointer pb-3 px-2 text-[15px] ${productTab === 'Draft' ? 'text-[var(--text-dark)] font-bold border-b-2 border-solid border-[var(--accent-color)]' : 'text-[var(--text-dark)] opacity-60 font-medium hover:opacity-100 transition-opacity'}`}>Draft</button>
                  </div>

                  <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm overflow-hidden auto-cols-[minmax(0,1fr)] overflow-x-auto mt-4">
                      <table className="w-full text-left min-w-[800px]">
                          <thead>
                              <tr className="border-b border-[var(--bg-gray)] opacity-70 text-[var(--text-dark)] text-[13px] font-medium uppercase tracking-wider">
                                  <th className="px-6 py-5">SKU ID</th>
                                  <th className="px-6 py-5">Product</th>
                                  <th className="px-6 py-5">Amount</th>
                                  <th className="px-4 py-5">Stocks</th>
                                  <th className="px-6 py-5">Sold</th>
                                  <th className="px-6 py-5">WishList</th>
                                  <th className="px-6 py-5 whitespace-nowrap">Publish Date</th>
                                  <th className="px-6 py-5 text-right">Action</th>
                              </tr>
                          </thead>
                          <tbody className="divide-y divide-[var(--bg-gray)]">
                              {products.map(p => {
                                  const statusColor = p.stock < 10 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600';
                                  const statusText = p.stock < 10 ? 'Low Stock' : 'In Stock';
                                  const finalPrice = p.price - (p.price * (p.discount || 0) / 100);
                                  return (
                                    <tr key={p.id} className="group hover:bg-[var(--bg-gray)] transition-colors">
                                        <td className="px-6 py-4 font-mono text-xs text-[var(--text-dark)] opacity-70">
                                            {String(p.id).match(/^[0-9]+$/) ? `#PRD-${p.id.toString().padStart(4, '0')}` : p.id}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <div className="w-10 h-10 bg-[var(--bg-gray)] rounded-lg flex items-center justify-center mr-4 text-xl flex-shrink-0">
                                                  {p.thumbnail ? (
                                                    <img src={p.thumbnail} className="w-10 h-10 object-cover rounded" alt="thumbnail" />
                                                  ) : (
                                                    renderIcon(p.icon)
                                                  )}
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-[var(--text-dark)]">{p.name}</p>
                                                    <span className={`mt-1 inline-block px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider whitespace-nowrap ${statusColor}`}>{statusText}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-[var(--price-color)]">₹{finalPrice.toFixed(2)}</div>
                                            {p.discount > 0 && <div className="text-[10px] text-red-500 line-through">₹{p.price.toFixed(2)}</div>}
                                        </td>
                                        <td className="px-4 py-4 font-medium text-[var(--text-dark)]">{p.stock.toLocaleString()}</td>
                                        <td className="px-6 py-4 font-medium text-[var(--primary-bg)]">{p.sales}</td>
                                        <td className="px-6 py-4 font-medium text-[var(--text-dark)]">
                                          <div className="flex items-center gap-1.5 border border-[var(--bg-gray)] px-2 py-1 rounded-lg w-fit">
                                              <i className="ph-fill ph-heart text-red-500"></i>
                                              <span className="text-xs">{p.wishlist || 0}</span>
                                          </div>
                                        </td>
                                        <td className="px-6 py-4 text-[13px] opacity-80 text-[var(--text-dark)] whitespace-nowrap">
                                          {p.publishDate || 'N/A'}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => handleOpenModal(p)} className="p-2 text-[var(--primary-bg)] opacity-60 hover:opacity-100 hover:bg-[var(--text-light)] rounded-lg transition-all"><i className="ph ph-pencil-simple font-bold"></i></button>
                                                <button onClick={() => handleDeleteProduct(p.id)} className="p-2 opacity-60 hover:opacity-100 text-red-600 hover:bg-[var(--text-light)] rounded-lg transition-all"><i className="ph ph-trash font-bold"></i></button>
                                            </div>
                                        </td>
                                    </tr>
                                  );
                              })}
                          </tbody>
                      </table>
                  </div>
              </div>
            )}

            {activeTab === 'add-product' && (
              <div id="section-add-product" className="section-content space-y-6">
                  <div className="flex justify-between items-center bg-[var(--text-light)] p-6 rounded-[24px] border border-[var(--bg-gray)] shadow-sm">
                      <div>
                          <h1 className="text-[28px] font-medium tracking-tight text-[var(--text-dark)]">{editProduct ? 'Edit Product' : 'Add New Product'}</h1>
                          <p className="text-sm mt-1 opacity-70 text-[var(--text-dark)]">Input details, images, and pricing to manage your inventory.</p>
                      </div>
                      <button type="button" onClick={handleCloseModal} className="opacity-60 text-[var(--text-dark)] hover:opacity-100 bg-[var(--bg-gray)] p-3 rounded-xl border-none cursor-pointer flex items-center justify-center transition-all hover:bg-red-50 hover:text-red-600">
                          <i className="ph ph-x text-xl font-bold"></i>
                      </button>
                  </div>
                  
                  <form id="product-form" className="space-y-6" onSubmit={handleSaveProduct}>
                      <div className="grid grid-cols-3 gap-6">
                          {/* Left Column (2/3) - Main form */}
                          <div className="col-span-2 flex flex-col gap-6">
                              <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm p-8">
                                  <h2 className="text-lg font-semibold text-[var(--text-dark)] mb-6">Basic Information</h2>
                                  <div className="space-y-6">
                                      <div>
                                          <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Product Name</label>
                                          <input type="text" name="name" required defaultValue={editProduct?.name || ''} placeholder="e.g. Concrete Mixer 200L" className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                      </div>
                                      <div>
                                          <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Product Description</label>
                                          <textarea name="desc" rows="5" defaultValue={editProduct?.desc || ''} placeholder="Provide a detailed description of the material, grade, and specifications..." className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none resize-none text-[var(--text-dark)] text-[15px]"></textarea>
                                      </div>
                                  </div>
                              </div>
                              
                              <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm p-8">
                                  <h2 className="text-lg font-semibold text-[var(--text-dark)] mb-6">Pricing & Inventory</h2>
                                  <div className="grid grid-cols-2 gap-6">
                                      <div>
                                          <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Price (₹)</label>
                                          <input type="number" name="price" required step="0.01" defaultValue={editProduct?.price || ''} placeholder="0.00" className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                      </div>
                                      <div>
                                          <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Discount (%)</label>
                                          <input type="number" name="discount" defaultValue={editProduct?.discount || 0} placeholder="0" min="0" max="100" className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                      </div>
                                      <div>
                                          <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Stocks Available</label>
                                          <input type="number" name="stock" required defaultValue={editProduct?.stock || ''} placeholder="0" className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                      </div>
                                      <div>
                                          <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">GST Number</label>
                                          <input type="text" name="gst" required defaultValue={editProduct?.gst || ''} placeholder="e.g. 22AAAAA0000A1Z5" className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none uppercase text-[var(--text-dark)] text-[15px]" />
                                      </div>
                                      <div className="col-span-2 border-t border-[var(--bg-gray)] pt-6 mt-2">
                                          <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">SKU ID <span className="text-red-500">*</span></label>
                                          <p className="text-xs opacity-60 text-[var(--text-dark)] mb-3">A unique stock keeping unit identifier is required for every product.</p>
                                          <input type="text" name="custom_id" required defaultValue={editProduct?.id || ''} placeholder="e.g. BLD-MIX-200L" className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                      </div>
                                  </div>
                              </div>
                          </div>
                          
                          {/* Right Column (1/3) - Media & Submit */}
                          <div className="flex flex-col gap-6">
                              <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm p-8">
                                  <div className="flex justify-between items-center mb-6">
                                      <h2 className="text-lg font-semibold text-[var(--text-dark)]">Product Media</h2>
                                  </div>
                                  <p className="text-xs opacity-60 text-[var(--text-dark)] mb-4">Upload up to 5 high-quality images. The first image will be used as the thumbnail.</p>
                                  <div className="grid grid-cols-2 gap-3">
                                      {images.map((img, index) => (
                                          <div 
                                              key={index} 
                                              onClick={() => !img && handleSlotClick(index)}
                                              className={`relative aspect-square w-full rounded-xl border-2 flex items-center justify-center overflow-hidden transition-colors ${
                                                  img 
                                                      ? (index === 0 ? 'border-[var(--button-bg)] col-span-2 h-44' : 'border-[var(--bg-gray)]') 
                                                      : `border-dashed border-[var(--bg-gray)] hover:border-[var(--button-bg)] hover:bg-[var(--button-bg)]/5 cursor-pointer ${index === 0 ? 'col-span-2 h-44' : ''}`
                                              }`}
                                          >
                                              {img ? (
                                                  <>
                                                      <img src={img} className="w-full h-full object-cover" alt={`preview-${index}`} />
                                                      {index === 0 && (
                                                          <span className="absolute bottom-3 left-3 bg-[#111827] text-white text-[10px] px-3 py-1 rounded-md font-bold tracking-wide shadow-md">
                                                              THUMBNAIL
                                                          </span>
                                                      )}
                                                      <button 
                                                          type="button"
                                                          onClick={(e) => handleRemoveImage(e, index)}
                                                          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-red-600 border-none cursor-pointer w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-50 hover:text-red-700 transition-all shadow-md z-10"
                                                      >
                                                          <i className="ph ph-trash font-bold text-sm"></i>
                                                      </button>
                                                  </>
                                              ) : (
                                                  <div className="flex flex-col items-center opacity-60 text-[var(--text-dark)]">
                                                      <div className="w-10 h-10 bg-[var(--bg-gray)] rounded-full flex items-center justify-center mb-2">
                                                          <i className="ph ph-image text-lg text-[var(--text-dark)]"></i>
                                                      </div>
                                                      <span className="text-[11px] font-semibold tracking-wide text-[var(--text-dark)]">Add Image</span>
                                                  </div>
                                              )}
                                          </div>
                                      ))}
                                  </div>
                                  <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />
                              </div>
                              
                              <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm p-6 sticky top-6">
                                  <button type="submit" form="product-form" className="w-full py-4 bg-[var(--button-bg)] text-[var(--text-dark)] border-none rounded-xl font-bold hover:bg-[var(--button-hover)] transition-colors shadow-sm cursor-pointer text-[15px] flex items-center justify-center">
                                      <i className="ph-fill ph-floppy-disk mr-2 text-lg"></i> {editProduct ? 'Update Product' : 'Publish Product'}
                                  </button>
                                  <button type="button" onClick={handleCloseModal} className="w-full mt-3 py-4 bg-transparent border border-[var(--bg-gray)] text-[var(--text-dark)] rounded-xl font-bold hover:bg-[var(--bg-gray)] transition-colors cursor-pointer text-[15px]">
                                      Discard Draft
                                  </button>
                              </div>
                          </div>
                      </div>
                  </form>
              </div>
            )}
            
            {activeTab === 'customers' && (
              <div id="section-customers" className="section-content space-y-6">
                  <div>
                      <h1 className="text-[28px] font-medium tracking-tight text-[var(--text-dark)]">Customer Insights</h1>
                      <p className="text-sm text-[var(--text-dark)] opacity-70 mt-1">Track feedback, buying patterns, and purchasing behavior.</p>
                  </div>

                  <div className="grid grid-cols-4 gap-6">
                      <div className="bg-[var(--text-light)] rounded-[20px] p-6 relative shadow-lg border border-[var(--bg-gray)]">
                          <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-xl flex items-center justify-center">
                                  <i className="ph-fill ph-star text-2xl"></i>
                              </div>
                              <div>
                                  <p className="text-xs opacity-70 text-[var(--text-dark)] font-medium">Avg. Feedback</p>
                                  <p className="text-2xl font-bold text-[var(--price-color)]">4.2/5</p>
                              </div>
                          </div>
                      </div>
                      <div className="bg-[var(--text-light)] rounded-[20px] p-6 relative shadow-lg border border-[var(--bg-gray)]">
                          <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                                  <i className="ph ph-crown text-2xl"></i>
                              </div>
                              <div>
                                  <p className="text-xs opacity-70 text-[var(--text-dark)] font-medium">Top Product</p>
                                  <p className="text-sm font-bold text-[var(--price-color)] mt-1">Premium Bricks</p>
                              </div>
                          </div>
                      </div>
                      <div className="bg-[var(--text-light)] rounded-[20px] p-6 relative shadow-lg border border-[var(--bg-gray)]">
                          <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-blue-50 text-[var(--primary-bg)] rounded-xl flex items-center justify-center">
                                  <i className="ph ph-tag text-2xl"></i>
                              </div>
                              <div>
                                  <p className="text-xs opacity-70 text-[var(--text-dark)] font-medium">Offer vs Actual</p>
                                  <p className="text-lg font-bold text-[var(--price-color)] mt-1">65% Offer Buys</p>
                              </div>
                          </div>
                      </div>
                      <div className="bg-[var(--text-light)] rounded-[20px] p-6 relative shadow-lg border border-[var(--bg-gray)]">
                          <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                                  <i className="ph ph-stack text-2xl"></i>
                              </div>
                              <div>
                                  <p className="text-xs opacity-70 text-[var(--text-dark)] font-medium">Avg Qty / Order</p>
                                  <p className="text-2xl font-bold text-[var(--price-color)]">120</p>
                              </div>
                          </div>
                      </div>
                  </div>

                  <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm overflow-hidden">
                      <div className="p-6 border-b border-[var(--bg-gray)] flex justify-between items-center">
                          <h2 className="text-base font-semibold text-[var(--text-dark)]">Customer Behavior Data</h2>
                      </div>
                      <table className="w-full text-left">
                          <thead>
                              <tr className="bg-[var(--bg-gray)] opacity-80 text-[var(--text-dark)] text-[11px] font-bold uppercase tracking-wider">
                                  <th className="px-8 py-4">Customer</th>
                                  <th className="px-6 py-4">Most Bought Product</th>
                                  <th className="px-6 py-4">Avg. Quantity</th>
                                  <th className="px-6 py-4">Offer vs Actual Price</th>
                                  <th className="px-8 py-4">Recent Feedback</th>
                              </tr>
                          </thead>
                          <tbody className="divide-y divide-[var(--bg-gray)]">
                              {customers.map(c => {
                                  const totalPurchases = c.offerPurchases + c.regularPurchases;
                                  const offerPct = Math.round((c.offerPurchases / totalPurchases) * 100);
                                  const actualPct = 100 - offerPct;
                                  return (
                                      <tr key={c.id} className="hover:bg-[var(--bg-gray)] transition-colors">
                                          <td className="px-8 py-5">
                                              <div className="flex items-center">
                                                  <img src={c.avatar} alt={c.name} className="w-8 h-8 rounded-full mr-3" />
                                                  <span className="font-semibold text-[var(--text-dark)]">{c.name}</span>
                                              </div>
                                          </td>
                                          <td className="px-6 py-5 text-[var(--text-dark)] font-medium">{c.mostBought}</td>
                                          <td className="px-6 py-5 font-bold text-[var(--price-color)]">{c.avgQty.toLocaleString()} units</td>
                                          <td className="px-6 py-5">
                                              <div className="flex flex-col gap-1.5 w-full max-w-[160px]">
                                                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-wide">
                                                      <span className="text-green-600">Offer: {offerPct}%</span>
                                                      <span className="text-[var(--primary-bg)]">Actual: {actualPct}%</span>
                                                  </div>
                                                  <div className="h-2 w-full bg-[var(--bg-gray)] rounded-full overflow-hidden flex">
                                                      <div className="h-full bg-green-400" style={{ width: `${offerPct}%` }}></div>
                                                      <div className="h-full bg-[var(--primary-bg)]" style={{ width: `${actualPct}%` }}></div>
                                                  </div>
                                              </div>
                                          </td>
                                          <td className="px-8 py-5">
                                              <div className="flex items-center gap-1.5">
                                                  <i className="ph-fill ph-star text-[var(--accent-color)] text-lg"></i>
                                                  <span className="text-sm font-bold text-[var(--text-dark)]">{c.feedback.split(' - ')[0]}</span>
                                                  <span className="text-xs opacity-60 text-[var(--text-dark)] ml-1 truncate max-w-[140px]">- {c.feedback.split(' - ')[1]}</span>
                                              </div>
                                          </td>
                                      </tr>
                                  )
                              })}
                          </tbody>
                      </table>
                  </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div id="section-orders" className="section-content space-y-6">
                  <div>
                      <h1 className="text-[28px] font-medium tracking-tight text-[var(--text-dark)]">Order Tracking</h1>
                      <p className="text-sm opacity-70 text-[var(--text-dark)] mt-1">Manage deliveries, returns, and fulfillment status.</p>
                  </div>

                  <div className="grid grid-cols-4 gap-6">
                      <div className="bg-[var(--text-light)] rounded-[20px] p-6 relative shadow-lg border border-[var(--bg-gray)]">
                          <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                                  <i className="ph ph-clock text-2xl"></i>
                              </div>
                              <div>
                                  <p className="text-xs opacity-70 text-[var(--text-dark)] font-medium">Pending Orders</p>
                                  <p className="text-2xl font-bold text-[var(--price-color)]">{(40 + pending).toLocaleString()}</p>
                              </div>
                          </div>
                      </div>
                      <div className="bg-[var(--text-light)] rounded-[20px] p-6 relative shadow-lg border border-[var(--bg-gray)]">
                          <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                                  <i className="ph ph-check-circle text-2xl"></i>
                              </div>
                              <div>
                                  <p className="text-xs opacity-70 text-[var(--text-dark)] font-medium">Delivered</p>
                                  <p className="text-2xl font-bold text-[var(--price-color)]">{(1840 + delivered).toLocaleString()}</p>
                              </div>
                          </div>
                      </div>
                      <div className="bg-[var(--text-light)] rounded-[20px] p-6 relative shadow-lg border border-[var(--bg-gray)]">
                          <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
                                  <i className="ph ph-arrows-counter-clockwise text-2xl"></i>
                              </div>
                              <div>
                                  <p className="text-xs opacity-70 text-[var(--text-dark)] font-medium">Returned</p>
                                  <p className="text-2xl font-bold text-[var(--price-color)]">{(10 + returned).toLocaleString()}</p>
                              </div>
                          </div>
                      </div>
                      <div className="bg-[var(--text-light)] rounded-[20px] p-6 relative shadow-lg border border-[var(--bg-gray)]">
                          <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                                  <i className="ph ph-warning-octagon text-2xl"></i>
                              </div>
                              <div>
                                  <p className="text-xs opacity-70 text-[var(--text-dark)] font-medium">Faulty / Damaged</p>
                                  <p className="text-2xl font-bold text-[var(--price-color)]">{(2 + faulty).toLocaleString()}</p>
                              </div>
                          </div>
                      </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mt-6">
                      <div className="bg-[var(--text-light)] p-6 rounded-[20px] border border-[var(--bg-gray)] shadow-sm">
                          <h3 className="text-sm opacity-70 text-[var(--text-dark)] font-medium mb-1">Top Selling Product</h3>
                          <p className="text-xl font-bold text-[var(--price-color)] truncate">{topSelling?.name || 'N/A'}</p>
                          <p className="text-sm opacity-60 text-[var(--text-dark)] mt-1">{topSelling?.sales || 0} units total sold</p>
                      </div>
                      <div className="bg-[var(--text-light)] p-6 rounded-[20px] border border-[var(--bg-gray)] shadow-sm">
                          <h3 className="text-sm opacity-70 text-[var(--text-dark)] font-medium mb-1">Least Selling Product</h3>
                          <p className="text-xl font-bold text-[var(--price-color)] truncate">{leastSelling?.name || 'N/A'}</p>
                          <p className="text-sm opacity-60 text-[var(--text-dark)] mt-1">{leastSelling?.sales || 0} units total sold</p>
                      </div>
                  </div>

                  <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm overflow-hidden mt-6">
                      <div className="p-6 border-b border-[var(--bg-gray)] flex justify-between items-center">
                          <h2 className="text-base font-semibold text-[var(--text-dark)]">Recent Orders</h2>
                          <div className="flex gap-2">
                              <select className="bg-[var(--bg-gray)] border-none rounded-lg text-[var(--text-dark)] text-xs font-medium px-3 py-2 outline-none">
                                  <option>All Status</option>
                                  <option>Pending</option>
                                  <option>Delivered</option>
                                  <option>Returned</option>
                                  <option>Faulty</option>
                              </select>
                          </div>
                      </div>
                      <table className="w-full text-left">
                          <thead>
                              <tr className="bg-[var(--bg-gray)] opacity-80 text-[var(--text-dark)] text-[11px] font-bold uppercase tracking-wider">
                                  <th className="px-8 py-4">Order ID</th>
                                  <th className="px-6 py-4">Customer</th>
                                  <th className="px-6 py-4">Product</th>
                                  <th className="px-6 py-4">Amount</th>
                                  <th className="px-6 py-4">Status</th>
                                  <th className="px-8 py-4 text-right">Date</th>
                              </tr>
                          </thead>
                          <tbody className="divide-y divide-[var(--bg-gray)]">
                              {orders.map((o, idx) => {
                                  let statusClass = 'bg-[var(--bg-gray)] text-[var(--text-dark)]';
                                  if(o.status === 'Delivered') statusClass = 'bg-green-50 text-green-600';
                                  if(o.status === 'Pending') statusClass = 'bg-blue-50 text-[var(--primary-bg)]';
                                  if(o.status === 'Returned') statusClass = 'bg-orange-50 text-orange-600';
                                  if(o.status === 'Faulty') statusClass = 'bg-red-50 text-red-600';

                                  return (
                                      <tr key={idx} className="hover:bg-[var(--bg-gray)] transition-colors">
                                          <td className="px-8 py-5 font-mono text-xs opacity-70 text-[var(--text-dark)]">{o.id}</td>
                                          <td className="px-6 py-5 font-semibold text-[var(--text-dark)]">{o.customer}</td>
                                          <td className="px-6 py-5 text-[var(--text-dark)] opacity-90">{o.product}</td>
                                          <td className="px-6 py-5 font-bold text-[var(--price-color)]">₹{o.amount.toFixed(2)}</td>
                                          <td className="px-6 py-5">
                                              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${statusClass}`}>{o.status}</span>
                                          </td>
                                          <td className="px-8 py-5 text-right opacity-60 text-[var(--text-dark)] text-xs">{o.date}</td>
                                      </tr>
                                  )
                              })}
                          </tbody>
                      </table>
                  </div>
              </div>
            )}

            {/* Discount Section */}
            {activeTab === 'discount' && (
              <div id="section-discount" className="section-content space-y-6">
                  <div className="flex justify-between items-center">
                      <div>
                          <h1 className="text-[28px] font-medium tracking-tight text-[var(--text-dark)]">Discount Management</h1>
                      </div>
                      <button onClick={() => setActiveTab('add-discount')} className="bg-[var(--button-bg)] text-[var(--text-dark)] px-6 py-3 rounded-xl font-medium flex items-center hover:bg-[var(--button-hover)] transition-colors border-none cursor-pointer">
                          <i className="ph ph-plus mr-2 text-[var(--text-dark)]"></i> Add Discount
                      </button>
                  </div>
                  <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm overflow-hidden auto-cols-[minmax(0,1fr)] overflow-x-auto mt-6">
                      {discounts.length === 0 ? (
                          <div className="p-12 text-center">
                              <p className="text-[var(--text-dark)] font-medium opacity-60">No Discounts Found</p>
                          </div>
                      ) : (
                          <table className="w-full text-left min-w-[800px]">
                              <thead>
                                  <tr className="bg-[var(--text-light)] opacity-80 text-[var(--text-dark)] text-[12px] font-bold tracking-wider border-b border-[var(--bg-gray)] uppercase">
                                      <th className="px-6 py-4">Discount Name</th>
                                      <th className="px-6 py-4">Off %</th>
                                      <th className="px-6 py-4">Duration</th>
                                      <th className="px-6 py-4">Products Applied</th>
                                      <th className="px-6 py-4">Status</th>
                                      <th className="px-6 py-4 text-right">Action</th>
                                  </tr>
                              </thead>
                              <tbody className="divide-y divide-[var(--bg-gray)]">
                                  {discounts.map(d => (
                                      <tr key={d.id} className="hover:bg-[var(--bg-gray)] transition-colors">
                                          <td className="px-6 py-4 font-semibold text-[var(--text-dark)]">{d.name}</td>
                                          <td className="px-6 py-4">
                                              <span className="bg-red-50 text-red-600 font-bold px-2.5 py-1 rounded-lg text-xs border border-red-100">{d.percentage}% OFF</span>
                                          </td>
                                          <td className="px-6 py-4 text-xs opacity-70 font-medium whitespace-nowrap">
                                              {d.startDate} to {d.endDate}
                                          </td>
                                          <td className="px-6 py-4 text-sm font-medium pt-5">
                                              <div className="flex -space-x-2">
                                                  {d.appliedProducts.slice(0, 3).map((pid, idx) => {
                                                      const prod = products.find(p => p.id.toString() === pid);
                                                      return prod ? (
                                                          <div key={idx} title={prod.name} className="w-8 h-8 rounded-full border-2 border-[var(--text-light)] bg-white flex items-center justify-center overflow-hidden">
                                                              {prod.thumbnail ? <img src={prod.thumbnail} className="w-full h-full object-cover" /> : <span className="text-xs text-[var(--text-dark)]">{prod.icon.startsWith('http') ? '📦' : prod.icon}</span>}
                                                          </div>
                                                      ) : null;
                                                  })}
                                                  {d.appliedProducts.length > 3 && (
                                                      <div className="w-8 h-8 rounded-full border-2 border-[var(--text-light)] bg-[var(--bg-gray)] flex items-center justify-center text-[10px] font-bold z-10 text-[var(--text-dark)]">
                                                          +{d.appliedProducts.length - 3}
                                                      </div>
                                                  )}
                                              </div>
                                          </td>
                                          <td className="px-6 py-4">
                                              {d.active ? (
                                                  <span className="text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-full border border-green-100 shadow-sm"><i className="ph-fill ph-check-circle mr-1"></i> Active</span>
                                              ) : (
                                                  <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full"><i className="ph-fill ph-minus-circle mr-1"></i> Inactive</span>
                                              )}
                                          </td>
                                          <td className="px-6 py-4 text-right">
                                              <button className="p-2 opacity-60 hover:opacity-100 text-red-600 hover:bg-red-50 rounded-lg transition-all border-none bg-transparent cursor-pointer"><i className="ph ph-trash font-bold"></i></button>
                                          </td>
                                      </tr>
                                  ))}
                              </tbody>
                          </table>
                      )}
                  </div>
              </div>
            )}

            {/* Location Section */}
            {activeTab === 'location' && (
              <div id="section-location" className="section-content space-y-6">
                  <div className="flex justify-between items-center">
                      <div>
                          <h1 className="text-[28px] font-medium tracking-tight text-[var(--text-dark)]">Location Management</h1>
                          <p className="text-sm mt-1 opacity-70 text-[var(--text-dark)]">Manage Your Location</p>
                      </div>
                      <button onClick={() => setIsLocationModalOpen(true)} className="bg-[var(--button-bg)] text-[var(--text-dark)] px-6 py-3 rounded-xl font-medium flex items-center hover:bg-[var(--button-hover)] transition-colors border-none cursor-pointer text-sm">
                          <i className="ph ph-plus mr-2 text-[var(--text-dark)] text-lg"></i> Add Location
                      </button>
                  </div>
                  <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm overflow-hidden auto-cols-[minmax(0,1fr)] overflow-x-auto mt-6">
                      <div className="p-6 border-b border-[var(--bg-gray)] flex justify-between items-center bg-[var(--bg-gray)]">
                          <h2 className="text-base font-semibold text-[var(--text-dark)]">Delivery Location</h2>
                      </div>
                      <table className="w-full text-left min-w-[600px]">
                          <thead>
                              <tr className="bg-[var(--text-light)] opacity-80 text-[var(--text-dark)] text-[12px] font-bold tracking-wider border-b border-[var(--bg-gray)]">
                                  <th className="px-6 py-4">Zip Code</th>
                                  <th className="px-6 py-4">Availability</th>
                                  <th className="px-6 py-4 text-right">Action</th>
                              </tr>
                          </thead>
                          <tbody>
                              <tr>
                                  <td colSpan="3" className="px-6 py-12 text-center text-[var(--text-dark)] opacity-70 text-sm font-medium">
                                      No Data Found
                                  </td>
                              </tr>
                          </tbody>
                      </table>
                  </div>
              </div>
            )}

            {/* Payment Section */}
            {activeTab === 'payment' && (
              <div id="section-payment" className="section-content space-y-6">
                  <div className="flex justify-between items-center">
                      <div>
                          <h1 className="text-[28px] font-medium tracking-tight text-[var(--text-dark)]">Payment Management</h1>
                      </div>
                      <button className="bg-[#635BFF] text-white px-6 py-3 rounded-xl font-bold flex items-center transition-colors border-none hover:bg-[#5249e5] cursor-pointer shadow-sm text-sm">
                          <i className="ph-fill ph-stripe-logo text-xl mr-2"></i> Connected with Stripe
                      </button>
                  </div>

                  <div className="flex gap-6 border-b border-[var(--bg-gray)] mt-8">
                      <button onClick={() => setPaymentTab('Receive Transaction')} className={`bg-transparent border-none cursor-pointer pb-3 px-2 text-[15px] ${paymentTab === 'Receive Transaction' ? 'text-[var(--text-dark)] font-bold border-b-2 border-solid border-[var(--accent-color)]' : 'text-[var(--text-dark)] opacity-60 font-medium hover:opacity-100 transition-opacity'}`}>Receive Transaction</button>
                      <button onClick={() => setPaymentTab('Refund Transaction')} className={`bg-transparent border-none cursor-pointer pb-3 px-2 text-[15px] ${paymentTab === 'Refund Transaction' ? 'text-[var(--text-dark)] font-bold border-b-2 border-solid border-[var(--accent-color)]' : 'text-[var(--text-dark)] opacity-60 font-medium hover:opacity-100 transition-opacity'}`}>Refund Transaction</button>
                  </div>

                  <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm overflow-hidden mt-6">
                      <div className="p-6 border-b border-[var(--bg-gray)] flex justify-between items-center bg-[var(--bg-gray)]">
                          <h2 className="text-[15px] font-bold text-[var(--text-dark)]">Total 0 Orders Found</h2>
                          <div className="relative w-[300px]">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                  <i className="ph ph-magnifying-glass text-[var(--text-dark)] opacity-50 text-lg"></i>
                              </div>
                              <input type="text" placeholder="Search from orders" className="w-full pl-10 pr-4 py-2 bg-white text-[var(--text-dark)] border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[var(--accent-color)]" />
                          </div>
                      </div>
                      <div className="p-12 text-center bg-white">
                          <p className="font-semibold text-lg text-[var(--text-dark)] opacity-70">No transactions found</p>
                      </div>
                  </div>
              </div>
            )}

            {/* Support section features implementation */}
            {activeTab === 'support' && (
                <div id="section-support" className="section-content space-y-6">
                    <div>
                        <h1 className="text-[28px] font-medium tracking-tight text-[var(--text-dark)]">Help & Support</h1>
                        <p className="text-sm opacity-70 text-[var(--text-dark)] mt-1">Get assistance, read guides, and contact our support team.</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                        {/* FAQ Section */}
                        <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm p-6">
                            <h2 className="text-lg font-semibold text-[var(--text-dark)] mb-4">Frequently Asked Questions</h2>
                            <div className="space-y-4">
                                <div className="pb-4 border-b border-[var(--bg-gray)]">
                                    <h3 className="font-medium text-[var(--text-dark)]">How do I update product inventory?</h3>
                                    <p className="text-sm opacity-70 text-[var(--text-dark)] mt-1">Navigate to the Products tab, click the pencil icon next to the product, and edit the 'Stocks' field.</p>
                                </div>
                                <div className="pb-4 border-b border-[var(--bg-gray)]">
                                    <h3 className="font-medium text-[var(--text-dark)]">When are payouts processed?</h3>
                                    <p className="text-sm opacity-70 text-[var(--text-dark)] mt-1">Payouts are automatically processed to your registered mapped bank account every Friday.</p>
                                </div>
                                <div>
                                    <h3 className="font-medium text-[var(--text-dark)]">How to handle a faulty return?</h3>
                                    <p className="text-sm opacity-70 text-[var(--text-dark)] mt-1">Go to Order Tracking, select the faulty order, and click 'Initiate Replacement' to generate a shipping label.</p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Us Section */}
                        <div className="space-y-6">
                            <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] bg-[var(--text-light)] rounded-[20px] p-6 relative shadow-lg border border-[var(--bg-gray)] flex items-start space-x-4">
                                <div className="w-12 h-12 bg-[#e0e7ff] text-[var(--primary-bg)] rounded-xl flex items-center justify-center flex-shrink-0">
                                    <i className="ph ph-envelope-simple text-2xl"></i>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-[var(--text-dark)]">Email Support</h3>
                                    <p className="text-sm opacity-70 text-[var(--text-dark)] mt-1">We aim to respond within 24 hours.</p>
                                    <a href="mailto:support@constructionecom.com" className="text-[var(--button-hover)] font-medium text-sm mt-2 inline-block">support@constructionecom.com</a>
                                </div>
                            </div>

                            <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] bg-[var(--text-light)] rounded-[20px] p-6 relative shadow-lg border border-[var(--bg-gray)] flex items-start space-x-4">
                                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <i className="ph ph-phone-call text-2xl"></i>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-[var(--text-dark)]">Phone Support</h3>
                                    <p className="text-sm opacity-70 text-[var(--text-dark)] mt-1">Available Mon-Fri, 9am - 6pm EST.</p>
                                    <p className="font-bold text-[var(--price-color)] mt-2">+1 (800) 123-4567</p>
                                </div>
                            </div>

                            <div className="bg-[var(--primary-bg)] rounded-[24px] shadow-sm p-6 text-[var(--text-light)]">
                                <h3 className="font-semibold mb-2">Need a detailed walkthrough?</h3>
                                <p className="text-sm opacity-80 mb-4">Read our comprehensive seller guide to maximize your sales and manage your store efficiently.</p>
                                <button className="bg-[var(--button-bg)] text-[var(--text-dark)] px-4 py-2 rounded-lg font-medium hover:bg-[var(--button-hover)] transition-colors w-full border-none">Read Seller Guide</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Profile Section */}
            {activeTab === 'profile' && (
                <div id="section-profile" className="section-content space-y-6">
                    <div className="flex justify-between items-center bg-[var(--text-light)] p-6 rounded-[24px] border border-[var(--bg-gray)] shadow-sm">
                        <div>
                            <h1 className="text-[28px] font-medium tracking-tight text-[var(--text-dark)]">Seller Profile</h1>
                            <p className="text-sm mt-1 opacity-70 text-[var(--text-dark)]">Manage your business information, compliance documents, and security.</p>
                        </div>
                    </div>
                    
                    <form className="space-y-6" onSubmit={(e) => {
                        e.preventDefault();
                        const fd = new FormData(e.target);
                        setSellerInfo({
                            name: fd.get('name'),
                            company: fd.get('company'),
                            email: fd.get('email'),
                            phone: fd.get('phone'),
                            address: fd.get('address')
                        });
                        alert('Profile changes saved successfully! Display header updated.');
                    }}>
                        <div className="grid grid-cols-3 gap-6">
                            <div className="col-span-2 flex flex-col gap-6">
                                <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm p-8">
                                    <h2 className="text-lg font-semibold text-[var(--text-dark)] mb-6">Personal & Business Details</h2>
                                    
                                    <div className="flex items-center gap-6 mb-8">
                                        <div className="relative cursor-pointer group" onClick={() => document.getElementById('profile-img-upload').click()}>
                                            <img src={profileDocs.profile?.url || "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-[var(--bg-gray)]" />
                                            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <i className="ph ph-upload-simple text-white text-xl"></i>
                                            </div>
                                            <button type="button" className="absolute bottom-0 right-0 bg-[var(--button-bg)] text-[var(--text-dark)] w-8 h-8 rounded-full flex items-center justify-center border-none shadow-sm cursor-pointer pointer-events-none">
                                                <i className="ph ph-camera text-sm font-bold"></i>
                                            </button>
                                            <input type="file" id="profile-img-upload" accept="image/*" className="hidden" onChange={(e) => handleDocUpload(e, 'profile')} />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-[var(--text-dark)] text-lg">{sellerInfo.name}</h3>
                                            <p className="text-sm opacity-60 text-[var(--text-dark)] mt-0.5">JPG, GIF or PNG. Max size of 800K</p>
                                        </div>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Full Name</label>
                                            <input type="text" name="name" required defaultValue={sellerInfo.name} className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Company/Business Name</label>
                                            <input type="text" name="company" required defaultValue={sellerInfo.company} className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Email Address</label>
                                            <input type="email" name="email" required defaultValue={sellerInfo.email} className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Phone Number</label>
                                            <input type="tel" name="phone" required defaultValue={sellerInfo.phone} className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                        </div>
                                        <div className="col-span-2">
                                            <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Business Location/Address</label>
                                            <input type="text" name="address" required defaultValue={sellerInfo.address} className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm p-8">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-lg font-semibold text-[var(--text-dark)]">Security & Authentication</h2>
                                    </div>
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Current Password</label>
                                            <input type="password" placeholder="••••••••" className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">New Password</label>
                                            <input type="password" placeholder="Enter new password" className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex flex-col gap-6">
                                <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm p-8">
                                    <h2 className="text-lg font-semibold text-[var(--text-dark)] mb-6">Compliance Documents</h2>
                                    <p className="text-xs opacity-60 text-[var(--text-dark)] mb-6">Upload necessary compliance files to verify your business credentials.</p>
                                    
                                    <div className="space-y-4">
                                        {[
                                            { id: 'aadhar', label: 'Aadhar Card', req: true },
                                            { id: 'pan', label: 'PAN Card', req: true },
                                            { id: 'trade', label: 'Trade License', req: true },
                                            { id: 'registration', label: 'Registration Document', req: true },
                                            { id: 'certificates', label: 'Certificates', req: false }
                                        ].map((doc) => (
                                            <div key={doc.id} className={`border ${profileDocs[doc.id] ? 'border-green-500 bg-green-50/30' : 'border-[var(--bg-gray)] bg-gray-50/50'} rounded-xl p-4 flex flex-col gap-3 transition-colors relative`}>
                                                <div className="flex justify-between items-start">
                                                    <div className="flex items-center">
                                                        <div className={`w-10 h-10 rounded-lg shadow-sm border flex items-center justify-center mr-3 ${profileDocs[doc.id] ? 'bg-green-100 border-green-200 text-green-600' : 'bg-white border-[var(--bg-gray)] text-red-500'}`}>
                                                            <i className={`ph-fill ${profileDocs[doc.id] ? 'ph-check-circle' : 'ph-file-pdf'} text-xl`}></i>
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-semibold text-[var(--text-dark)]">
                                                                {doc.label} {doc.req && <span className="text-red-500">*</span>}
                                                            </p>
                                                            <p className={`text-xs mt-0.5 ${profileDocs[doc.id] ? 'text-green-700 font-medium' : 'opacity-50'}`}>
                                                                {profileDocs[doc.id] ? profileDocs[doc.id].name : 'Required local document'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="relative">
                                                    <input 
                                                        type="file" 
                                                        required={doc.req && !profileDocs[doc.id]} 
                                                        accept="image/*,.pdf" 
                                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                                                        onChange={(e) => handleDocUpload(e, doc.id)} 
                                                    />
                                                    <div className="w-full py-2.5 bg-white border border-dashed border-[var(--bg-gray)] rounded-lg text-center text-xs font-semibold text-[var(--text-dark)] flex items-center justify-center gap-2 hover:bg-[var(--bg-gray)] transition-colors">
                                                        <i className="ph ph-upload-simple text-sm"></i>
                                                        {profileDocs[doc.id] ? 'Replace File' : 'Browse Local Files...'}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                
                                <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm p-6 sticky top-6">
                                  <button type="submit" className="w-full py-4 bg-[var(--button-bg)] text-[var(--text-dark)] border-none rounded-xl font-bold hover:bg-[var(--button-hover)] transition-colors shadow-sm cursor-pointer text-[15px] flex items-center justify-center">
                                      <i className="ph-fill ph-floppy-disk mr-2 text-lg"></i> Save Profile Changes
                                  </button>
                              </div>
                            </div>
                        </div>
                    </form>
                </div>
            )}

            {/* Full Page Add Discount */}
            {activeTab === 'add-discount' && (
              <div id="section-add-discount" className="section-content space-y-6">
                  <div className="flex justify-between items-center bg-[var(--text-light)] p-6 rounded-[24px] border border-[var(--bg-gray)] shadow-sm">
                      <div>
                          <h1 className="text-[28px] font-medium tracking-tight text-[var(--text-dark)]">Create New Discount</h1>
                          <p className="text-sm mt-1 opacity-70 text-[var(--text-dark)]">Configure percentage drops and bind them to specific products.</p>
                      </div>
                      <button type="button" onClick={() => setActiveTab('discount')} className="opacity-60 text-[var(--text-dark)] hover:opacity-100 bg-[var(--bg-gray)] p-3 rounded-xl border-none cursor-pointer flex items-center justify-center transition-all hover:bg-red-50 hover:text-red-600">
                          <i className="ph ph-x text-xl font-bold"></i>
                      </button>
                  </div>
                  
                  <form id="discount-form" className="space-y-6" onSubmit={(e) => { 
                        e.preventDefault(); 
                        const fd = new FormData(e.target);
                        const selectedProducts = fd.getAll('selected_products');
                        if (selectedProducts.length === 0) {
                            alert('Please select at least one product to apply the discount.');
                            return;
                        }
                        
                        const newDiscount = {
                            id: Date.now(),
                            name: fd.get('discount_name'),
                            percentage: parseFloat(fd.get('discount_pct')),
                            startDate: fd.get('start_date'),
                            endDate: fd.get('end_date'),
                            active: fd.get('is_active') === 'on',
                            appliedProducts: selectedProducts
                        };

                        setDiscounts([newDiscount, ...discounts]);
                        
                        setProducts(products.map(p => {
                            if (selectedProducts.includes(p.id.toString())) {
                                return { ...p, discount: newDiscount.percentage };
                            }
                            return p;
                        }));

                        setActiveTab('discount'); 
                  }}>
                      <div className="grid grid-cols-3 gap-6">
                          <div className="col-span-2 flex flex-col gap-6">
                              <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm p-8">
                                  <h2 className="text-lg font-semibold text-[var(--text-dark)] mb-6">Discount Configuration</h2>
                                  <div className="grid grid-cols-2 gap-6">
                                      <div className="col-span-2">
                                          <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Discount Name / Event Title</label>
                                          <input type="text" name="discount_name" required placeholder="e.g. Summer Clearance Sale" className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                      </div>
                                      <div>
                                          <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Discounted Percentage (%)</label>
                                          <input type="number" name="discount_pct" required placeholder="e.g. 15" min="1" max="100" className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                      </div>
                                      <div>
                                          <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Availability Status</label>
                                          <div className="flex items-center h-[52px] bg-[var(--bg-gray)] rounded-xl px-5">
                                              <input type="checkbox" name="is_active" id="activeDiscountFull" defaultChecked className="w-4 h-4 accent-[var(--accent-color)] rounded mr-3 cursor-pointer" />
                                              <label htmlFor="activeDiscountFull" className="text-sm font-semibold text-[var(--text-dark)] cursor-pointer">Activate immediately after saving</label>
                                          </div>
                                      </div>
                                      <div>
                                          <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Start Date</label>
                                          <input type="date" name="start_date" required className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                      </div>
                                      <div>
                                          <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">End Date</label>
                                          <input type="date" name="end_date" required className="w-full px-5 py-3.5 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-[15px]" />
                                      </div>
                                  </div>
                              </div>
                          </div>
                          
                          <div className="flex flex-col gap-6">
                              <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm p-8">
                                  <div className="flex justify-between items-center mb-6">
                                      <h2 className="text-lg font-semibold text-[var(--text-dark)]">Attach to Products</h2>
                                  </div>
                                  <div className="border border-[var(--bg-gray)] rounded-xl overflow-hidden">
                                      <div className="bg-[var(--bg-gray)] px-4 py-3 border-b border-[var(--bg-gray)]">
                                          <label className="block text-xs font-semibold text-[var(--text-dark)]">Multiple Selection Allowed</label>
                                      </div>
                                      <div className="max-h-[220px] overflow-y-auto px-4 py-1 custom-scrollbar bg-white">
                                          {products.map(p => (
                                              <div key={p.id} className="flex items-center py-2.5 border-b border-[var(--bg-gray)] last:border-0 transition-colors hover:bg-gray-50 rounded px-2 -mx-2">
                                                  <input type="checkbox" name="selected_products" value={p.id} id={`p-${p.id}-disc`} className="w-4 h-4 accent-[var(--accent-color)] rounded mr-3 cursor-pointer" />
                                                  <div className="flex-1 overflow-hidden">
                                                      <label htmlFor={`p-${p.id}-disc`} className="text-[13px] font-medium text-[var(--text-dark)] cursor-pointer block truncate">{p.name}</label>
                                                      <span className="text-[10px] opacity-60 font-bold text-[var(--text-dark)]">₹{p.price}</span>
                                                  </div>
                                              </div>
                                          ))}
                                      </div>
                                  </div>
                              </div>
                              
                              <div className="bg-[var(--text-light)] rounded-[24px] border border-[var(--bg-gray)] shadow-sm p-6 sticky top-6">
                                  <button type="submit" className="w-full py-4 bg-[var(--button-bg)] text-[var(--text-dark)] border-none rounded-xl font-bold hover:bg-[var(--button-hover)] transition-colors shadow-sm cursor-pointer text-[15px] flex items-center justify-center">
                                      <i className="ph-fill ph-tag mr-2 text-lg"></i> Launch Discount
                                  </button>
                                  <button type="button" onClick={() => setActiveTab('discount')} className="w-full mt-3 py-4 bg-transparent border border-[var(--bg-gray)] text-[var(--text-dark)] rounded-xl font-bold hover:bg-[var(--bg-gray)] transition-colors cursor-pointer text-[15px]">
                                      Cancel Draft
                                  </button>
                              </div>
                          </div>
                      </div>
                  </form>
              </div>
            )}

        </div>
      </main>

      {isLocationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black opacity-40 -z-10" onClick={() => setIsLocationModalOpen(false)}></div>
            <div className="bg-[var(--text-light)] w-full max-w-lg rounded-[24px] flex flex-col shadow-2xl overflow-hidden relative">
                <div className="flex justify-between items-center p-6 border-b border-[var(--bg-gray)]">
                    <h3 className="text-xl font-bold text-[var(--text-dark)]">Add Location</h3>
                    <button onClick={() => setIsLocationModalOpen(false)} className="opacity-60 text-[var(--text-dark)] hover:opacity-100 bg-transparent border-none cursor-pointer">
                        <i className="ph ph-x text-2xl"></i>
                    </button>
                </div>
                
                <div className="px-6 py-5">
                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsLocationModalOpen(false); }}>
                        <div>
                            <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Zip Code</label>
                            <input type="text" required placeholder="Enter Zip Code" className="w-full px-4 py-3 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-sm" />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Availability</label>
                            <select required defaultValue="Available" className="w-full px-4 py-3 bg-[var(--bg-gray)] border-none rounded-xl focus:ring-2 focus:ring-[var(--button-bg)] focus:outline-none text-[var(--text-dark)] text-sm">
                                <option value="Available">Available</option>
                                <option value="Not Available">Not Available</option>
                            </select>
                        </div>
                        <div className="pt-2 flex gap-3">
                            <button type="submit" className="flex-1 px-4 py-3.5 bg-[var(--button-bg)] text-[var(--text-dark)] border-none rounded-xl font-bold hover:bg-[var(--button-hover)] transition-colors cursor-pointer text-[15px]">Save Location</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
      )}



    </div>
  );
}
