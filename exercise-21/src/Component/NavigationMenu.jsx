import React from 'react';
import { NavLink, Link } from 'react-router-dom';

const NavigationMenu = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          Exercise 21: Route IDs
        </Link>
        <nav className="navbar-links">
          <NavLink
            to="/users"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Users List
          </NavLink>
          <NavLink
            to="/dishes"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Dishes Menu
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default NavigationMenu;
