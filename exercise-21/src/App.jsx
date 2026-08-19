import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import NavigationMenu from './Component/NavigationMenu';
import UserList from './Component/UserList';
import UserDetail from './Component/UserDetail';
import DishList from './Component/DishList';
import DishDetail from './Component/DishDetail';
import './App.css';

const NotFound = () => (
  <div className="card text-center">
    <h2>404 - Page Not Found</h2>
    <p>The page you are looking for does not exist.</p>
    <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
      <Link to="/users" className="btn btn-primary">Go to Users</Link>
      <Link to="/dishes" className="btn btn-secondary">Go to Dishes</Link>
    </div>
  </div>
);

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <NavigationMenu />
        <main className="content-container">
          <Routes>
            <Route path="/" element={<Navigate to="/users" replace />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/users/:id" element={<UserDetail />} />
            <Route path="/dishes" element={<DishList />} />
            <Route path="/dishes/:id" element={<DishDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
