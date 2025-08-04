import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  viewMode: "user",
  searchHistory: [],
  searchResults: [],
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.viewMode = "user";
      state.searchHistory = [];
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
    },
    // switchViewMode: (state) => {
    //   state.viewMode = state.viewMode === "user" ? "filmmaker" : "user";
    // },

    switchViewMode: (state, action) => {
      if (action.payload) {
        state.viewMode = action.payload;
      } else {
        state.viewMode = state.viewMode === "user" ? "filmmaker" : "user";
      }
    },

    addSearchHistory: (state, action) => {
      const newItem = action.payload;
      state.searchHistory = [
        newItem,
        ...state.searchHistory.filter((item) => item !== newItem),
      ].slice(0, 10);
    },
    removeSearchHistory: (state, action) => {
      state.searchHistory = state.searchHistory.filter(
        (item) => item !== action.payload
      );
    },
  },
});

export const {
  login,
  logout,
  updateUser,
  switchViewMode,
  addSearchHistory,
  removeSearchHistory,
} = authSlice.actions;

export default authSlice.reducer;
