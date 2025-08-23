import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  location: '',
  refrigerator: false,
  kitchen: false,
  bathroom: false,
  AC: false,
  TV: false,
  form: '',
};

const { reducer, actions } = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setFilters: (state, { payload }) => payload,
    resetFilters: () => initialState,
  },
});

export default reducer;

export const { setFilters, resetFilters } = actions;
