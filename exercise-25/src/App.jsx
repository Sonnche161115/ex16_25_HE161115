import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import NavigationBar from './Component/NavigationBar';
import ProductList from './Component/ProductList';
import Cart from './Component/Cart';
import ProductForm from './Component/ProductForm';

function App() {
  return (
    <div className="min-vh-100 bg-light">
      <NavigationBar />
      <main className="pb-5">
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/add-product" element={<ProductForm />} />
          <Route path="*" element={<Navigate to="/products" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
