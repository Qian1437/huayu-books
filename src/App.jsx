import React from 'react';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="site-title">Huayu Books</h1>
        <nav className="main-nav">
          <ul>
            <li><a href="#home" className="nav-link">Home</a></li>
            <li><a href="#books" className="nav-link">Books</a></li>
            <li><a href="#about" className="nav-link">About</a></li>
          </ul>
        </nav>
      </header>

      <main className="app-main">
        <ProductList />
      </main>

      <footer className="app-footer">
        <p>© 2025 Huayu Books. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
