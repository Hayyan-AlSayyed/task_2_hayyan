import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './NavBar.css';
import type { NavbarProps } from '../../../types';

const Navbar = ({ links, logo }: NavbarProps) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const activeLink = location.pathname;

  return (
    <nav className="navbar between-flex p-relative">
      <div className="navbar__logo">
        <img src={logo} alt="Little Learners Logo" />
      </div>

      <div className={`navbar__links flex ${isMenuOpen ? 'open' : ''}`}>
        {links.map((link) => (
          <Link
            key={link.id}
            to={link.href}
            className={`nav-item ${activeLink === link.href ? 'active-link' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <button className="nav-item mobile-bars" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        <img className="bars" src="./assets/imgs/Bars.png" alt="Toggle Menu" />
      </button>
    </nav>
  );
};

export default Navbar;
