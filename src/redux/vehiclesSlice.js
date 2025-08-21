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
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export default reducer;

/**
 * Selectors
 */
export const selectVehicles = (state) => state.vehicles.vehicles;
export const selectIsLoading = (state) => state.vehicles.loading;
export const selectIsError = (state) => state.vehicles.error;
/**
 * Actions
 */
export const { saveVehicles, setFilters, clearVehicles, setLoading, setError } =
  actions;

/**
 * Dispatchers
 */
export const handleGetVehicles = () => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    dispatch(setError(null));
    const res = await api.get('/campers');
    dispatch(saveVehicles(res.data.items));
  } catch (err) {
    dispatch(setError(err.message || 'Failed to load vehicles'));
  } finally {
    dispatch(setLoading(false));
  }
};
