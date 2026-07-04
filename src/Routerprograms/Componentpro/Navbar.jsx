import React from 'react';
import { NavLink } from 'react-router-dom';
import './navbar.css';

const Navbar = () => {
  return (
    <nav style={{ padding: '10px', background: '#333' }}>
      <NavLink to="/" style={navStyle} end>Home</NavLink>
      <NavLink to="/about" style={navStyle}>About</NavLink>
      <NavLink to="/services" style={navStyle}>Services</NavLink>
      <NavLink to="/contact" style={navStyle}>Contact</NavLink>
    </nav>
  );
};

const navStyle = ({ isActive }) => ({
  margin: '0 15px',
  color: isActive ? 'orange' : 'white',
  textDecoration: 'none'
});

export default Navbar;
