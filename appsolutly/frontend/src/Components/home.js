import React, {createContext, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import SideBar from "./sideBar";
import {Outlet} from "react-router-dom";
import CatImage from "./API/DashboardCatImage";
import DashboardJoke from "./API/DashboardJoke";

function Home(){
    const dispatch=useDispatch();
    const lightTheme=useSelector((state)=>state.themeKey);
    const [refresh,setRefresh]=useState(true);

    return(
        <div className={"mainPart"+ (lightTheme? "" : " dark")}>
            <div className="flex flex-col lg:flex-row items-center justify-center"></div>
                <div className="lg:w-1/2">
                    <CatImage/>
                </div>
                <div className="lg:w-1/2 flex items-center justify-center">
                    <DashboardJoke/>
                </div>
        </div>
    )
}

export default Home;