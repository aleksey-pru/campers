import { configureStore } from '@reduxjs/toolkit';
import vehiclesReducer from './vehiclesSlice.js'

export const store = configureStore({
  reducer: {
    vehicles: vehiclesReducer
  }
})