import {configureStore} from "@reduxjs/toolkit";
import counterReducer from "../features/counts/counterSlice"
import userFetch from "../features/users/userSlice"
export const store = configureStore({
    reducer: {
        counter: counterReducer,
        users: userFetch
    }
});