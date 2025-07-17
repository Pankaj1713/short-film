import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import { persistStore, persistReducer, createTransform } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { thunk } from "redux-thunk";
import homeReducer from "./slices/homeSlice";

const persistConfig = {
  key: "root",
  storage,
};

const homePersistConfig = {
  key: "home",
  storage,
};

const persistedAuthReducer = persistReducer(persistConfig, authReducer);
const persistedHomeReducer = persistReducer(homePersistConfig, homeReducer);

const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
    home: persistedHomeReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(thunk),
});

export const persistor = persistStore(store);
export default store;
