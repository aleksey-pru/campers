import React from 'react';
import s from './Navigation.module.css';
import { NavLink } from 'react-router-dom';

function Navigation() {
  return (
    <div className={s.navWrapper}>
      <nav className={s.nav}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? `${s.navLink} ${s.active}` : s.navLink
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/catalog"
          className={({ isActive }) =>
            isActive ? `${s.navLink} ${s.active}` : s.navLink
          }
        >
          Catalog
        </NavLink>
      </nav>
    </div>
  );
}

export default Navigation;
