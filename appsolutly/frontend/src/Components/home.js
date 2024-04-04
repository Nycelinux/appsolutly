import React, {createContext, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import SideBar from "./sideBar";
import {Outlet} from "react-router-dom";
import CatImage from "./API/DashboardCatImage";
import DashboardJoke from "./API/DashboardJoke";

export const refreshContext=createContext();
function Home(){
    const dispatch=useDispatch();
    const lightTheme=useSelector((state)=>state.themeKey);
    const [refresh,setRefresh]=useState(true);

    return(
        <div className={"mainPart"+ (lightTheme? "" : " dark")}>
            <div className="flex flex-col items-center">
                <CatImage/>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <DashboardJoke/>
            </div>
        </div>
    )
}

export default Home;