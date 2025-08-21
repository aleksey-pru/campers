import React from 'react';
import s from './Loader.module.css';
import { MoonLoader } from 'react-spinners';

function Loader() {
  return (
    <>
      <div className={s.overlay}></div>
      <div className={s.loader}>
        <MoonLoader />
      </div>
    </>
  );
}

export default Loader;
