import React, { useState, useEffect } from 'react';
import axios from 'axios';
import categories from '../data/categories.json';
const images = import.meta.glob('../assets/books/*.png', { eager: true });

function ProductList({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');

  // 加载产品数据
  useEffect(() => {
    axios
      .get('http://localhost:4000/api/products')
      .then((res) => setProducts(res.data))
      .catch((err) => console.error('Failed to fetch products:', err));
  }, []);

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  return (
    <div>
      {/* 分类选择 */}
      <label htmlFor="category-select">Filter by Category: </label>
      <select
        id="category-select"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={{ marginBottom: '1rem', padding: '0.5rem', fontSize: '1rem' }}
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* 产品卡片 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          columnGap: '1.5rem',
          rowGap: '2.5rem',
          marginTop: '1rem',
        }}
      >
        {filteredProducts.map((book) => (
          <div
            key={book.id}
            style={{
              
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '0.75rem', // ↓ 原来是 '1rem'，更紧凑
              textAlign: 'center',
              boxShadow: '2px 2px 6px rgba(0,0,0,0.1)',
              backgroundColor: '#fff',
              minHeight: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              marginBottom:'1rem', 
             

            }}
          >
            <div className="book-info">
              <img
                src={images[`../assets/books/${book.cover}`]?.default}
                alt={book.title}
                style={{ width: '100%', height: '250px', objectFit: 'cover',borderRadius: '4px' }}
              />


              <h3>{book.title}</h3>
              <p>Author: {book.author}</p>
              <p>Category: {book.category}</p>
              <p>
                <strong>CHF {book.price}</strong>
              </p>
            </div>
            <button
              onClick={() => addToCart(book)}
              style={{
                marginTop: '1rem',
                padding: '0.5rem 1rem',
                fontSize: '0.9rem',
                backgroundColor: '#007bff',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
