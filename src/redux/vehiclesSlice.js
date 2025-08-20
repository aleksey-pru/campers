import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  vehicles: [],
  total: 0,
  filters: {},
  favourites: [],
  loading: false,
  error: null
}

const vehiclesSlice = createSlice({
  name: 'vehicles',
  initialState,
  reducers: {}
})

export default vehiclesSlice.reducer;