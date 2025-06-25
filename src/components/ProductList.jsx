import React, { useState } from 'react';
import products from '../data/products.json';
import categories from '../data/categories.json';
const images = import.meta.glob('../assets/books/*.png', { eager: true });
function ProductList() {
  // 选中的分类，默认是空字符串，表示显示全部
  const [selectedCategory, setSelectedCategory] = useState('');

  // 过滤出当前选中分类的产品，若未选分类则显示全部
  const filteredProducts = selectedCategory
    ? products.filter(p => p.category === selectedCategory)
    : products;

  return (
    <div>
      {/* 分类选择下拉菜单 */}
      <label htmlFor="category-select">Filter by Category: </label>
      <select
        id="category-select"
        value={selectedCategory}
        onChange={e => setSelectedCategory(e.target.value)}
        style={{ marginBottom: '1rem', padding: '0.5rem', fontSize: '1rem' }}
      >
        <option value="">All Categories</option>
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      {/* 产品列表 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.5rem',
        marginTop: '1rem'
      }}>
        {filteredProducts.map(book => (
          <div key={book.id} style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '1rem',
            textAlign: 'center',
            boxShadow: '2px 2px 6px rgba(0,0,0,0.1)'
          }}>
            <img
            src={images[`../assets/${book.cover}`]?.default}
            alt={book.title}
            style={{ width: '100%', height: 'auto', borderRadius: '4px' }}
          />
            <h3>{book.title}</h3>
            <p>Author: {book.author}</p>
            <p>Category: {book.category}</p>
            <p><strong>CHF {book.price}</strong></p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
