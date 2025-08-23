import React from 'react';
import s from '../../pages/CamperPage/CamperPage.module.css';

function Features({ vehicle }) {
  return (
    <div className={s.features}>
      <h3>Vehicle details</h3>
      <ul>
        <li>Form: {vehicle.form}</li>
        <li>Length: {vehicle.length}</li>
        <li>Width: {vehicle.width}</li>
        <li>Height: {vehicle.height}</li>
        <li>Tank: {vehicle.tank}</li>
        <li>Consumption: {vehicle.consumption}</li>
      </ul>
    </div>
  );
}

export default Features;
