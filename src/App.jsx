import React from 'react';
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import Products from './admin-panel/pages/Products';
import AddProduct from './admin-panel/pages/AddProduct';
import Orders from './admin-panel/pages/Orders';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="top-nav">
          <div className="nav-content">
            <div className="logo">E-Commerce Admin</div>
            <div className="nav-tabs">
              <NavLink 
                to="/products"
                className={({ isActive }) => `nav-tab ${isActive || window.location.pathname.includes('/add') || window.location.pathname.includes('/edit') ? 'active' : ''}`}
              >
                📦 Products
              </NavLink>
              <NavLink 
                to="/orders"
                className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}
              >
                🛒 Orders
              </NavLink>
            </div>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/products" replace />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/add" element={<AddProduct />} />
            <Route path="/products/edit/:id" element={<AddProduct />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
