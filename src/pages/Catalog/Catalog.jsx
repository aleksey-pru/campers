import React, { useEffect, useMemo, useState } from 'react';
import s from './Catalog.module.css';
import { useDispatch, useSelector } from 'react-redux';
import {
  handleGetVehicles,
  selectIsError,
  selectIsLoading,
  selectVehicles,
} from '../../redux/vehiclesSlice.js';
import Loader from '../../components/Loader/Loader.jsx';
import VehicleCard from '../../components/VehicleCard/VehicleCard.jsx';
import Filters from '../../components/Filters/Filters.jsx';
import { useLocation } from 'react-router-dom';
import { parseQueryToFilters } from '../../utils/filterUtils.js';
import { setFilters } from '../../redux/filtersSlice.js';

function Catalog() {
  const dispatch = useDispatch();
  const location = useLocation();
  const vehiclesArray = useSelector(selectVehicles);
  const filters = useSelector((state) => state.filters);

  // const filteredVehicles = useMemo(() => {
  //   return vehiclesArray.filter((v) => {
  //     if (filters.location && v.location !== filters.location) return false;
  //     if (filters.form && v.form !== filters.form) return false;
  //     const equipmentKeys = [
  //       'refrigerator',
  //       'kitchen',
  //       'bathroom',
  //       'ac',
  //       'automatic',
  //       'tv',
  //     ];
  //     for (let key of equipmentKeys) {
  //       if (filters[key] && !v[key]) return false;
  //     }
  //     return true;
  //   });
  // }, [vehiclesArray, filters]);
  const loading = useSelector(selectIsLoading);
  const error = useSelector(selectIsError);
  const [itemsToShow, setItemsToShow] = useState(4);
  const itemsPerLoad = 4;
  useEffect(() => {
    dispatch(handleGetVehicles());
  }, [dispatch]);
  useEffect(() => {
    const parsedFilters = parseQueryToFilters(location.search);
    dispatch(setFilters(parsedFilters));
  }, [location.search, dispatch]);
  const filteredVehicles = useMemo(() => {
    if (!vehiclesArray.length) return [];
    return vehiclesArray.filter((v) => {
      if (filters.location && v.location !== filters.location) return false;
      if (filters.form && v.form !== filters.form) return false;
      const equipmentKeys = [
        'refrigerator',
        'kitchen',
        'bathroom',
        'AC',
        'automatic',
        'TV',
      ];
      for (let key of equipmentKeys) {
        if (filters[key] && !v[key]) return false;
      }
      return true;
    });
  }, [vehiclesArray, filters]);
  // const vehicles = useMemo(() => {
  //   return vehiclesArray.map((vehicle) => ({
  //     ...vehicle,
  //     displayName: `${vehicle.name} (${vehicle.location})`,
  //   }));
  // }, [vehiclesArray]);

  if (loading) return <Loader />;
  if (error) return <div>Error: {error}</div>;

  const canLoadMore = itemsToShow < filteredVehicles.length;
  const currentVehicles = filteredVehicles.slice(0, itemsToShow);
  return (
    <div className={s.catalog}>
      <aside className={s.sidebar}>
        <Filters initialFilters={filters} />
      </aside>
      <ul className={s.list}>
        {filteredVehicles.length === 0 ? (
          <div className={s.emptyState}>
            <p>No camper available</p>
          </div>
        ) : (
          <>
            {filteredVehicles.slice(0, itemsToShow).map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}

            {canLoadMore && filteredVehicles.length > itemsToShow && (
              <div>
                <button
                  className={s.loadMoreBtn}
                  onClick={() => setItemsToShow((prev) => prev + itemsPerLoad)}
                >
                  Load More
                </button>
              </div>
            )}
          </>
        )}
      </ul>
    </div>
  );
}

export default Catalog;
