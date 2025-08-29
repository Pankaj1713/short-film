import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import movieReducer from "./slices/movieSlice";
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

const moviePersistConfig = {
  key: "movie",
  storage,
};

const persistedAuthReducer = persistReducer(persistConfig, authReducer);
const persistedHomeReducer = persistReducer(homePersistConfig, homeReducer);
const persistedMovieReducer = persistReducer(moviePersistConfig, movieReducer);

const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
    home: persistedHomeReducer,
    movie: persistedMovieReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(thunk),
});

export const persistor = persistStore(store);
export default store;
