import React from 'react';
import { useParams } from 'react-router-dom';
import { selectVehicles } from '../../redux/vehiclesSlice.js';
import { useSelector } from 'react-redux';

function VehicleDetails() {
  const { id } = useParams();
  const vehicles = useSelector(selectVehicles);
  const vehicle = vehicles.find((v) => v.id === id);
  if (!vehicle) return <div>Vehicle not found</div>;
  return (
    <div>
      <h1>{vehicle.name}</h1>
      <p>{vehicle.description}</p>
      <img src={vehicle.gallery[0]?.original} alt={vehicle.name} />
    </div>
  );
}

export default VehicleDetails;
