import React, { useState } from 'react';
import AboutUs from './AboutUs';
import ProductList from './ProductList';
import CartItem from './CartItem';
import './App.css';

export default function App() {
  const [page, setPage] = useState('landing'); // 'landing' | 'products' | 'cart'

  if (page === 'landing') {
    return (
      <main className="landing-page">
        <h1>حديقة الفردوس</h1>
        <AboutUs />
        <button className="btn-primary" onClick={() => setPage('products')}>
          ابدأ الآن
        </button>
      </main>
    );
  }

  return (
    <div>
      {page === 'products' ? (
        <ProductList onNavigate={setPage} />
      ) : (
        <CartItem onNavigate={setPage} />
      )}
    </div>
  );
}
