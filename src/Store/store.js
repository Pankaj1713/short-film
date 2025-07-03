import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import { persistStore, persistReducer, createTransform } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { thunk } from "redux-thunk";
import homeReducer from "./slices/homeSlice";
import profileReducer from "./slices/profileSlice";

// const authTransform = createTransform(
//   (inboundState) => ({
//     token: inboundState.token,
//   }),
//   (outboundState) => ({
//     token: outboundState.token,
//   }),
//   { whitelist: ["auth"] }
// );

const persistConfig = {
  key: "root",
  storage,
  // transforms: [authTransform],
};

// const persistedAuthReducer = persistReducer(persistConfig, authReducer);
const persistedProfileReducer = persistReducer(persistConfig, profileReducer);

const store = configureStore({
  reducer: {
    auth: persistedProfileReducer,
    home: homeReducer,
    profile: persistedProfileReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(thunk),
});

export const persistor = persistStore(store);
export default store;
