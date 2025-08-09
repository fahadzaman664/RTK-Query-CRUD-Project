import { configureStore } from "@reduxjs/toolkit";
import {  studentApi } from "../features/student.slice";
import searchSlice from "../features/student.slice.jsx";
export const store = configureStore({
  reducer: {
    app: searchSlice,
    [studentApi.reducerPath]: studentApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(studentApi.middleware),
});
