import React from 'react';
import s from './Layout.module.css';
import Header from '../Header/Header.jsx';
import { Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div className={s.app}>
      <Header />
      <main className={s.main}>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
