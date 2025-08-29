import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  formData: null, // will hold the movie submission form
  loading: false,
  error: null,
};

const movieSlice = createSlice({
  name: "movie",
  initialState,
  reducers: {
    setMovieForm: (state, action) => {
      state.formData = action.payload;
      state.loading = false;
      state.error = null;
    },
    updateMovieForm: (state, action) => {
      state.formData = {
        ...state.formData,
        ...action.payload, // merge updated fields
      };
    },
    clearMovieForm: (state) => {
      state.formData = null;
      state.loading = false;
      state.error = null;
    },
    setMovieLoading: (state) => {
      state.loading = true;
      state.error = null;
    },
    setMovieError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  setMovieForm,
  updateMovieForm,
  clearMovieForm,
  setMovieLoading,
  setMovieError,
} = movieSlice.actions;

export default movieSlice.reducer;
