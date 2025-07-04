import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import { persistStore, persistReducer, createTransform } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { thunk } from "redux-thunk";
import homeReducer from "./slices/homeSlice";
import profileReducer from "./slices/profileSlice";

const persistConfig = {
  key: "root",
  storage,
};

const homePersistConfig = {
  key: "home",
  storage,
};

const profilePersistConfig = {
  key: "profile",
  storage,
};

const persistedAuthReducer = persistReducer(persistConfig, authReducer);
const persistedHomeReducer = persistReducer(homePersistConfig, homeReducer);
const persistedProfileReducer = persistReducer(
  profilePersistConfig,
  profileReducer
);

const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
    home: persistedHomeReducer,
    profile: persistedProfileReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(thunk),
});

export const persistor = persistStore(store);
export default store;
