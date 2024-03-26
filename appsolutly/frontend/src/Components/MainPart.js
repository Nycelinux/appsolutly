import React from "react";
import "./mainPart.css";
import SideBar from "./sideBar";
import {Outlet} from "react-router-dom";
import {useSelector} from "react-redux";
import CatImage from "./API/DashboardCatImage";
import DashboardJoke from "./API/DashboardJoke";


function MainPart(){


    const lightTheme=useSelector((state)=>state.themeKey);

    return(
        <div className={"mainPart"+ (lightTheme? "" : " dark")}>
            <SideBar/>
            <Outlet/>
            <div className="flex flex-col items-center">
                <CatImage/>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <DashboardJoke/>
            </div>
        </div>
    )
}

export default MainPart;