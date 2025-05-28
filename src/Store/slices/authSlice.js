import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  viewMode: "user",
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
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
    },
    switchViewMode: (state, action) => {
      // state.viewMode = action.payload;
      state.viewMode = state.viewMode === "user" ? "filmmaker" : "user";
    },
  },
});

export const { login, logout, updateUser, switchViewMode } = authSlice.actions;
export default authSlice.reducer;
