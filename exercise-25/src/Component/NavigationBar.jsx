import React from 'react';
import { NavLink as RouterNavLink, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartTotalCount } from '../redux/cartSlice';
import {
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  Container,
  Badge,
} from 'reactstrap';

const NavigationBar = () => {
  const totalCount = useSelector(selectCartTotalCount);

  return (
    <Navbar color="dark" dark expand="md" className="mb-4 shadow-sm">
      <Container>
        <NavbarBrand tag={Link} to="/products" className="fw-bold fs-4">
          🛒 Redux Shop
        </NavbarBrand>
        <Nav className="ms-auto align-items-center" navbar>
          <NavItem>
            <NavLink
              tag={RouterNavLink}
              to="/products"
              className={({ isActive }) => (isActive ? 'active fw-bold' : '')}
            >
              Products
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink
              tag={RouterNavLink}
              to="/add-product"
              className={({ isActive }) => (isActive ? 'active fw-bold' : '')}
            >
              Add Product
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink
              tag={RouterNavLink}
              to="/cart"
              className={({ isActive }) =>
                `d-flex align-items-center ${isActive ? 'active fw-bold' : ''}`
              }
            >
              Cart
              <Badge
                color="primary"
                pill
                className="ms-2"
                style={{ fontSize: '0.8rem' }}
              >
                {totalCount}
              </Badge>
            </NavLink>
          </NavItem>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
