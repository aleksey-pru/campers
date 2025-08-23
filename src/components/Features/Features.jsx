import React from 'react';
import s from './Features.module.css';
import { EQUIPMENT_LIST } from '../../constants/FEATURES.js';

function Features({ vehicle }) {
  return (
    <div className={s.features}>
      <ul className={s.items}>
        {EQUIPMENT_LIST.map(
          (item) =>
            vehicle[item.key] && (
              <li className={s.item} key={item.key}>
                <item.icon className={s.icon} /> {item.label}
              </li>
            )
        )}
      </ul>
      <div className={s.containerDetails}>
        <h3>Vehicle details</h3>
        <div className={s.line}></div>
        <ul className={s.detailsItems}>
          <li className={s.detailsItem}>
            <span>Form:</span> <span>{vehicle.form}</span>
          </li>
          <li className={s.detailsItem}>
            <span>Length:</span> <span>{vehicle.length}</span>
          </li>
          <li className={s.detailsItem}>
            <span>Width:</span> <span>{vehicle.width}</span>
          </li>
          <li className={s.detailsItem}>
            <span>Height:</span> <span>{vehicle.height}</span>
          </li>
          <li className={s.detailsItem}>
            <span>Tank:</span> <span>{vehicle.tank}</span>
          </li>
          <li className={s.detailsItem}>
            <span>Consumption:</span> <span>{vehicle.consumption}</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Features;
