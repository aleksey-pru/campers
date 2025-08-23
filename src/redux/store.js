import { configureStore } from '@reduxjs/toolkit';
import vehiclesReducer from './vehiclesSlice.js';
import filtersReducer from './filtersSlice.js';

export const store = configureStore({
  reducer: {
    vehicles: vehiclesReducer,
    filters: filtersReducer,
  },
});
