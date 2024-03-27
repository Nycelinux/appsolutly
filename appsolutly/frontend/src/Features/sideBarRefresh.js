import {createSlice} from "@reduxjs/toolkit";

export const sidebarRefresh = createSlice({
    name: "refreshSidebar",
    initialState: true,
    reducers: {
        sidebarRefreshFun: (state) => {
            console.log("Refreshing sidebar from Redux");
            return (state = !state);
        },
    },
});

export const { sidebarRefreshFun } = sidebarRefresh.actions;
export default sidebarRefresh.reducer;