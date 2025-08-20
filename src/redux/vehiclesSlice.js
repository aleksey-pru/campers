import { createSlice } from '@reduxjs/toolkit';
import api from '../api/axios.js';
import { INITIAL_STATE } from './constants/constants.js';

/**
 * Reducer
 */
const { reducer, actions } = createSlice({
  name: 'vehicles',
  initialState: INITIAL_STATE,
  reducers: {
    saveVehicles(state, action) {
      state.vehicles = action.payload;
    },
    setFilters(state, action) {
      state.filters = action.payload;
    },
    clearVehicles(state) {
      state.vehicles = [];
      state.total = 0;
    },
  },
});

export default reducer;

/**
 * Actions
 */
export const { saveVehicles } = actions;

/**
 * Dispatchers
 */
export const handleGetVehicles = () => async (dispatch) => {
  const res = await api.get('/campers');
  dispatch(saveVehicles(res.data.items));
};
