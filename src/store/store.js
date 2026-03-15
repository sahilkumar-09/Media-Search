import { configureStore } from "@reduxjs/toolkit";
import searchReducer from "./features/search.slice";
import collectionReducer from "./features/collection.slice"

export const store = configureStore({
  reducer: {
    search: searchReducer,
    collection: collectionReducer
  },
});
