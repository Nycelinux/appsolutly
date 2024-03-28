import {configureStore} from "@reduxjs/toolkit";
import themeSliceReducer from "./SliceTheme";
import {sidebarRefresh} from "./sideBarRefresh";
export const store=configureStore({
    reducer:{
        themeKey:themeSliceReducer,
        refreshKey: sidebarRefresh,
    },
});