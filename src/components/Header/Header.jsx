import React from 'react';
import s from './Header.module.css';
import { Link } from 'react-router-dom';
import Logo from '../../assets/Logo.svg';
import Navigation from '../Navigation/Navigation.jsx';

function Header() {
  return (
    <header className={s.header}>
      <Link to="/">
        <img src={Logo} alt="Logo TravelTrucks" />
      </Link>
      <Navigation />
    </header>
  );
}

export default Header;
