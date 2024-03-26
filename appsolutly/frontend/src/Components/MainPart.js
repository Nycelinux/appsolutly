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
            <CatImage/>
            <DashboardJoke/>
        </div>
    )
}

export default MainPart;