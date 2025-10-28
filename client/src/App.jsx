import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';

import ProductList from './components/ProductList';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

// ✅ 新增的四个区块组件
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ContactSection from './components/ContactSection';
import SiteFooter from './components/SiteFooter';

import './App.css';

function App() {
  // 持久化登录状态
  const [user, setUser] = useState(() => {
    return localStorage.getItem('user') || null;
  });

  const handleLogin = (email) => {
    setUser(email);
    localStorage.setItem('user', email);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // 购物车状态：持久化
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // 添加图书（合并数量）
  const addToCart = (book) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === book.id);
      if (existing) {
        return prev.map(item =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...book, quantity: 1 }];
      }
    });
  };

  // 减少图书数量
  const decreaseQuantity = (id) => {
    setCartItems(prev =>
      prev
        .map(item =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  // 移除整个项
  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  // 清空购物车
  const clearCart = () => {
    setCartItems([]);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <h1 className="site-title">Huayu Books</h1>
          <nav className="main-nav">
            <ul>
              <li><Link to="/">Home</Link></li>
              {/* 锚点：跳到页面内区块 */}
              <li><a className="nav-link" href="#about">About</a></li>
              <li><a className="nav-link" href="#services">Services</a></li>
              <li><a className="nav-link" href="#contact">Contact</a></li>

              <li><Link to="/cart">Cart ({totalItems})</Link></li>
              {user ? (
                <>
                  <li>Welcome, {user}</li>
                  <li><button onClick={handleLogout}>Logout</button></li>
                </>
              ) : (
                <>
                  <li><Link to="/login">Login</Link></li>
                  <li><Link to="/register">Register</Link></li>
                </>
              )}
            </ul>
          </nav>
        </header>

        <main className="app-main">
          <Routes>
            {/* 首页：产品列表 + 三个区块 + 页脚 */}
            <Route
              path="/"
              element={
                <>
                  <ProductList addToCart={addToCart} />
                  <AboutSection />
                  <ServicesSection />
                  <ContactSection />
                  <SiteFooter />
                </>
              }
            />

            <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
            <Route path="/register" element={<RegisterPage onRegister={handleLogin} />} />

            <Route
              path="/cart"
              element={user ? (
                <CartPage
                  cartItems={cartItems}
                  clearCart={clearCart}
                  removeFromCart={removeFromCart}
                  decreaseQuantity={decreaseQuantity}
                />
              ) : (
                <Navigate to="/login" />
              )}
            />

            <Route path="/checkout" element={<CheckoutPage />} />
          </Routes>
        </main>

        {/* 全局底部如果要保留，也可以放，但现在首页已有 SiteFooter，这里就不重复了
        <footer className="app-footer">
          <p>© 2025 Huayu Books. All rights reserved.</p>
        </footer>
        */}
      </div>
    </Router>
  );
}

export default App;
