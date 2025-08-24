import { configureStore } from '@reduxjs/toolkit';
import vehiclesReducer from './vehiclesSlice.js';
import filtersReducer from './filtersSlice.js';
import favoritesReducer from './favoritesSlice.js';

export const store = configureStore({
  reducer: {
    vehicles: vehiclesReducer,
    filters: filtersReducer,
    favorites: favoritesReducer,
  },
});
