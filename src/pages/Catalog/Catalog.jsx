import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  handleGetVehicles,
  selectIsError,
  selectIsLoading,
  selectVehicles,
} from '../../redux/vehiclesSlice.js';
import Loader from '../../components/Loader/Loader.jsx';

function Catalog() {
  const dispatch = useDispatch();
  const vehiclesArray = useSelector(selectVehicles);
  const loading = useSelector(selectIsLoading);
  const error = useSelector(selectIsError);
  const vehicles = useMemo(() => {
    return vehiclesArray.reduce((acc, vehicle) => {
      acc[vehicle.id] = {
        ...vehicle,
        displayName: `${vehicle.name} (${vehicle.location})`,
      };
      return acc;
    }, {});
  }, [vehiclesArray]);
  useEffect(() => {
    dispatch(handleGetVehicles());
  }, [dispatch]);
  if (loading) return <Loader />;
  if (error) return <div>Error: {error}</div>;
  return (
    <div>
      <h1>Catalog</h1>
      <ul>
        {Object.values(vehicles).map((v) => (
          <li key={v.id}>{v.displayName}</li>
        ))}
      </ul>
    </div>
  );
}

export default Catalog;
