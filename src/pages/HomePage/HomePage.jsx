import React from 'react';
import s from './HomePage.module.css';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <>
      <div className={s.homePage}>
        <div className={s.text}>
          <h1>Campers of your dreams</h1>
          <p>You can find everything you want in our catalog</p>
          <Link to={'/catalog'}>
            <button className={s.btn}>View now</button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default HomePage;
