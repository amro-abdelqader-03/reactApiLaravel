import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./Reducer/index.jsx";

const store = configureStore({ reducer: rootReducer });

store.subscribe(() => {
    try {
        window.localStorage.setItem(
            "cart",
            JSON.stringify(store.getState().cart.cart),
        );
    } catch (error) {
        console.error("Could not save cart:", error);
    }
});

export default store;
