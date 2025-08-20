import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { handleGetVehicles } from '../../redux/vehiclesSlice.js';

function HomePage() {
  const dispatch = useDispatch();
  useEffect(() => {
    try {
      dispatch(handleGetVehicles());
    } catch (error) {
      console.error(error);
    }
  }, [dispatch]);
  return <div>Home</div>;
}

export default HomePage;
