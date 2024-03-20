import {configureStore} from "@reduxjs/toolkit";
import themeSliceReducer from "./SliceTheme";
export const store=configureStore({
    reducer:{
        themeKey:themeSliceReducer,
    },
});