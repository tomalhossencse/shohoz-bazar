'use client';

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = savedTheme === 'dark' || (!savedTheme && prefersDark);

    if (isDark) {
      document.documentElement.classList.add('dark');
    }
    setDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const addToCart = () => {
    setCartCount(prev => prev + 1);
  };

  const products = [
    { id: 1, name: "Organic Honey 500g", price: "$12.99", oldPrice: "$15.99", discount: "20%", image: "https://images.unsplash.com/photo-1587049352846-4a222e784acc?w=400&h=400&fit=crop", rating: 4.8, reviews: 124 },
    { id: 2, name: "Extra Virgin Olive Oil 1L", price: "$18.99", oldPrice: "$24.99", discount: "25%", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop", rating: 4.9, reviews: 89 },
    { id: 3, name: "Basmati Rice 5kg", price: "$22.99", oldPrice: "", discount: "", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop", rating: 4.7, reviews: 156 },
    { id: 4, name: "Red Lentils 1kg", price: "$8.99", oldPrice: "$11.99", discount: "15%", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=400&fit=crop", rating: 4.6, reviews: 78 },
    { id: 5, name: "Whole Wheat Flour 2kg", price: "$6.99", oldPrice: "", discount: "", image: "https://images.unsplash.com/photo-1628672795205-4d0e2c7c1e1c?w=400&h=400&fit=crop", rating: 4.5, reviews: 92 },
    { id: 6, name: "Organic Cane Sugar 1kg", price: "$5.99", oldPrice: "$7.99", discount: "10%", image: "https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400&h=400&fit=crop", rating: 4.4, reviews: 67 },
    { id: 7, name: "Himalayan Pink Salt 500g", price: "$9.99", oldPrice: "", discount: "", image: "https://images.unsplash.com/photo-1607672632458-9eb56696346b?w=400&h=400&fit=crop", rating: 4.9, reviews: 143 },
    { id: 8, name: "Premium Spice Collection", price: "$24.99", oldPrice: "$32.99", discount: "30%", image: "https://images.unsplash.com/photo-1596040033229-a0b3b7e8c5e0?w=400&h=400&fit=crop", rating: 4.8, reviews: 201 },
  ];

  const categories = [
    { name: "Honey", image: "https://images.unsplash.com/photo-1587049352846-4a222e784acc?w=200&h=200&fit=crop" },
    { name: "Oils", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&h=200&fit=crop" },
    { name: "Rice", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop" },
    { name: "Lentils", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=200&h=200&fit=crop" },
    { name: "Spices", image: "https://images.unsplash.com/photo-1596040033229-a0b3b7e8c5e0?w=200&h=200&fit=crop" },
    { name: "Flour", image: "https://images.unsplash.com/photo-1628672795205-4d0e2c7c1e1c?w=200&h=200&fit=crop" },
    { name: "Tea", image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=200&h=200&fit=crop" },
    { name: "Snacks", image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=200&h=200&fit=crop" },
  ];

  const brands = [
    { name: "Nature's Best", logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=200&fit=crop" },
    { name: "Fresh Harvest", logo: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&h=200&fit=crop" },
    { name: "Pure Organic", logo: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=200&h=200&fit=crop" },
    { name: "Golden Fields", logo: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=200&h=200&fit=crop" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white/95 dark:bg-gray-800/95 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 shadow-sm backdrop-blur-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">Shohoz Bazar</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Your Daily Grocery Store</p>
              </div>
            </div>

            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input type="text" placeholder="Search for products..." className="w-full pl-10 pr-24 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all" />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-5 py-1.5 rounded-md hover:from-orange-600 hover:to-orange-700 transition-all font-medium shadow-md">Search</button>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <button onClick={toggleDarkMode} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" aria-label="Toggle dark mode">
                {darkMode ? (
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" /></svg>
                ) : (
                  <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
                )}
              </button>
              <button className="flex items-center gap-2 hover:text-orange-600 dark:hover:text-orange-500 transition-colors text-gray-700 dark:text-gray-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                <span className="text-sm font-medium">Sign In</span>
              </button>
              <button className="flex items-center gap-2 hover:text-orange-600 dark:hover:text-orange-500 transition-colors relative text-gray-700 dark:text-gray-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                <span className="text-sm font-medium">Cart</span>
                {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-pulse">{cartCount}</span>}
              </button>
            </div>
          </div>

          <nav className="py-4">
            <ul className="flex items-center gap-8 text-sm font-medium">
              <li><a href="#" className="text-orange-600 dark:text-orange-500 hover:text-orange-700 dark:hover:text-orange-400 transition-colors">Home</a></li>
              <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-500 transition-colors">Deals</a></li>
              <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-500 transition-colors">New Arrivals</a></li>
              <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-500 transition-colors">Popular</a></li>
              <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-500 transition-colors">Brands</a></li>
              <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-500 transition-colors">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 dark:from-gray-800 dark:via-gray-850 dark:to-gray-800 py-16 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl group cursor-pointer">
              <Image src="https://images.unsplash.com/photo-1587049352846-4a222e784acc?w=800&h=500&fit=crop" alt="Organic Honey" width={800} height={500} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent flex items-center">
                <div className="p-10">
                  <span className="inline-block bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-3 animate-pulse">LIMITED OFFER</span>
                  <h2 className="text-4xl font-bold text-white mb-3 leading-tight">Pure Organic Honey</h2>
                  <p className="text-lg text-gray-200 mb-4">Nature&apos;s sweetest gift</p>
                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="text-3xl font-bold text-orange-400">25% OFF</span>
                    <span className="text-lg text-gray-300 line-through">$15.99</span>
                  </div>
                  <button className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-3 rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">Shop Now</button>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow-2xl group cursor-pointer">
              <Image src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&h=500&fit=crop" alt="Olive Oil" width={800} height={500} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent flex items-center">
                <div className="p-10">
                  <span className="inline-block bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">BEST SELLER</span>
                  <h2 className="text-3xl font-bold text-white mb-3 leading-tight">Extra Virgin Olive Oil</h2>
                  <p className="text-lg text-gray-200 mb-4">100% Pure & Natural</p>
                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="text-3xl font-bold text-green-400">$18.99</span>
                  </div>
                  <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-3 rounded-lg hover:from-green-600 hover:to-green-700 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">Order Now</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">Shop by Category</h2>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {categories.map((category, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl bg-white dark:bg-gray-700 p-4 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="relative h-20 mb-3">
                    <Image src={category.image} alt={category.name} fill className="object-cover rounded-lg group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-sm font-medium text-center block text-gray-900 dark:text-white">{category.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Special Offers</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Limited time deals you don&apos;t want to miss</p>
            </div>
            <a href="#" className="text-orange-600 dark:text-orange-500 hover:text-orange-700 dark:hover:text-orange-400 font-medium flex items-center gap-2 group">
              View All
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {products.map((product) => (
              <div key={product.id} className="group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative">
                  {product.discount && (
                    <div className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-lg">{product.discount} OFF</div>
                  )}
                  <div className="relative h-56 bg-gray-100 dark:bg-gray-700 overflow-hidden">
                    <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold mb-2 line-clamp-2 text-gray-900 dark:text-white min-h-[40px]">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">({product.reviews})</span>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl font-bold text-orange-600 dark:text-orange-500">{product.price}</span>
                    {product.oldPrice && <span className="text-sm text-gray-400 dark:text-gray-500 line-through">{product.oldPrice}</span>}
                  </div>
                  <button onClick={addToCart} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-2.5 rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all text-sm font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">Popular Brands</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {brands.map((brand, index) => (
              <div key={index} className="bg-white dark:bg-gray-700 p-8 rounded-xl flex flex-col items-center justify-center hover:shadow-xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 group">
                <div className="relative w-24 h-24 mb-4 overflow-hidden rounded-lg">
                  <Image src={brand.logo} alt={brand.name} fill className="object-cover group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span className="font-semibold text-gray-900 dark:text-white">{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-gray-300 py-16 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                </div>
                <span className="text-xl font-bold text-white">Shohoz Bazar</span>
              </div>
              <p className="text-sm mb-6 text-gray-400">Your trusted source for quality groceries and daily essentials.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 text-lg">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 text-lg">Customer Service</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Return Policy</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 text-lg">Contact Us</h4>
              <ul className="space-y-3 text-sm">
                <li>+880 1712-345678</li>
                <li>info@shohozbazar.com</li>
                <li>Dhaka, Bangladesh</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-sm text-gray-400">© 2026 Shohoz Bazar. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
