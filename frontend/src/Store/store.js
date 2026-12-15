import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "../Reducer/index.jsx";

const store = configureStore({ reducer: rootReducer });

export default store;
