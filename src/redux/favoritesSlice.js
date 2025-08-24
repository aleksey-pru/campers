import { createSlice } from '@reduxjs/toolkit';

const initialState = JSON.parse(localStorage.getItem('favorites')) || [];

const { reducer, actions } = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, { payload }) => {
      const index = state.findIndex((id) => id === payload);
      if (index >= 0) {
        state.splice(index, 1); // якщо вже є – видаляємо
      } else {
        state.push(payload); // якщо нема – додаємо
      }
      localStorage.setItem('favorites', JSON.stringify(state));
    },
    clearFavorites: () => {
      localStorage.removeItem('favorites');
      return [];
    },
  },
});

export default reducer;

export const { toggleFavorite, clearFavorites } = actions;
