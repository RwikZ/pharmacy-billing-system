import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ background: '#2c3e50', padding: '15px 20px', display: 'flex', gap: '20px' }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>🏥 Pharmacy</Link>
      <Link to="/medicines" style={{ color: 'white', textDecoration: 'none' }}>Medicines</Link>
      <Link to="/customers" style={{ color: 'white', textDecoration: 'none' }}>Customers</Link>
      <Link to="/billing" style={{ color: 'white', textDecoration: 'none' }}>Billing</Link>
    </nav>
  );
}

export default Navbar;