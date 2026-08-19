import React, { useState } from 'react';
import { Provider, useSelector } from 'react-redux';
import { store } from './redux/store';
import ProductList from './Component/ProductList';
import Cart from './Component/Cart';
import './App.css';

// Inner component to access Redux state for header badge
const MainContent = () => {
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'products' | 'cart'
  const cartItems = useSelector((state) => state.cart.items);
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="header-container">
          <div className="brand-section">
            <span className="brand-icon">🛍️</span>
            <div>
              <h1 className="brand-title">Redux Shopping Cart</h1>
              <p className="brand-subtitle">Exercise 24: Introduction to Redux State Management</p>
            </div>
          </div>

          <nav className="header-nav">
            <button
              className={`nav-btn ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              📋 All Views
            </button>
            <button
              className={`nav-btn ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              📦 Products
            </button>
            <button
              className={`nav-btn cart-nav-btn ${activeTab === 'cart' ? 'active' : ''}`}
              onClick={() => setActiveTab('cart')}
            >
              🛒 Cart
              {totalCartCount > 0 && (
                <span className="cart-badge">{totalCartCount}</span>
              )}
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content container">
        {activeTab === 'all' && (
          <div className="split-view">
            <section className="products-view">
              <ProductList />
            </section>
            <section className="cart-view">
              <Cart />
            </section>
          </div>
        )}

        {activeTab === 'products' && (
          <section className="single-view">
            <ProductList />
          </section>
        )}

        {activeTab === 'cart' && (
          <section className="single-view">
            <Cart />
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>FER - React & Redux Toolkit Exercise 24 | Complete Shopping Cart Implementation</p>
      </footer>
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <MainContent />
    </Provider>
  );
}

export default App;
