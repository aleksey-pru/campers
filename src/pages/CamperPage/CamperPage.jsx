import React, { useState } from 'react';
import s from './CamperPage.module.css';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectVehicles } from '../../redux/vehiclesSlice.js';
import Reviews from '../../components/Reviews/Reviews.jsx';
import Features from '../../components/Features/Features.jsx';

function CamperPage() {
  const { id } = useParams();
  const vehicles = useSelector(selectVehicles);
  const vehicle = vehicles.find((v) => v.id === id);
  const [activeTab, setActiveTab] = useState('features');
  if (!vehicle) return <div>Vehicle not found</div>;
  return (
    <div className={s.detailsPage}>
      <h1>{vehicle.name}</h1>
      <div className={s.price}>€{vehicle.price}.00</div>

      <div className={s.gallery}>
        {vehicle.gallery.map((img, i) => (
          <img key={i} src={img.thumb} alt={vehicle.name} />
        ))}
      </div>

      <p className={s.description}>{vehicle.description}</p>

      <div className={s.tabs}>
        <button
          className={activeTab === 'features' ? s.active : ''}
          onClick={() => setActiveTab('features')}
        >
          Features
        </button>
        <button
          className={activeTab === 'reviews' ? s.active : ''}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews
        </button>
      </div>

      <div className={s.content}>
        <div className={s.left}>
          {activeTab === 'features' ? (
            <Features vehicle={vehicle} />
          ) : (
            <Reviews reviews={vehicle.reviews} />
          )}
        </div>

        <div className={s.right}>
          <div className={s.formBox}>
            <h3>Book your campervan now</h3>
            <form>
              <input type="text" placeholder="Name*" required />
              <input type="email" placeholder="Email*" required />
              <input type="date" placeholder="Booking date*" required />
              <textarea placeholder="Comment" />
              <button type="submit">Send</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CamperPage;
