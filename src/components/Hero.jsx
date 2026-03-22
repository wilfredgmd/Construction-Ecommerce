import React, { useState, useEffect } from 'react';

const slidesData = [
  {
    image: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1587582423116-ec07293f0395?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
    title: "Your constructive materials are here",
    desc: "Premium quality construction materials delivered to your site.",
    btn: "Shop Heavy Machinery"
  },
  {
    image: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')",
    title: "Build the future with us",
    desc: "The best architecture starts with the best supplies.",
    btn: "Shop Now"
  },
  {
    image: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')",
    title: "Safety and reliability first",
    desc: "Equip your team with the highest safety standards.",
    btn: "View Safety Gear"
  },
    {
    image: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1485083269755-a7b559a4fe5e?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
    title: "Safety and reliability first",
    desc: "Equip your team with the highest safety standards.",
    btn: "View Safety Gear"
  },
    {
    image: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1429497419816-9ca5cfb4571a?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
    title: "Safety and reliability first",
    desc: "Equip your team with the highest safety standards.",
    btn: "View Safety Gear"
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const changeSlide = (direction) => {
    setCurrentSlide((prev) => {
      let newIndex = prev + direction;
      if (newIndex >= slidesData.length) newIndex = 0;
      if (newIndex < 0) newIndex = slidesData.length - 1;
      return newIndex;
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      changeSlide(1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-slider-container">
      {slidesData.map((slide, index) => (
        <div 
          key={index}
          className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: slide.image }}
        >
          <div className="hero-content">
            <h2>{slide.title}</h2>
            <p>{slide.desc}</p>
            <button onClick={() => document.querySelector('.main-content')?.scrollIntoView({ behavior: 'smooth' })}>
              {slide.btn}
            </button>
          </div>
        </div>
      ))}
      <button className="hero-nav prev" onClick={() => changeSlide(-1)}>
        <i className="fas fa-chevron-left"></i>
      </button>
      <button className="hero-nav next" onClick={() => changeSlide(1)}>
        <i className="fas fa-chevron-right"></i>
      </button>
    </section>
  );
}
