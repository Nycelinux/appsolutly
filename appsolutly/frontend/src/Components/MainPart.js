import React from "react";
import "./mainPart.css";
import SideBar from "./sideBar";
import {Outlet} from "react-router-dom";
import {useSelector} from "react-redux";


function MainPart(){


    const lightTheme=useSelector((state)=>state.themeKey);

    return(
        <div className={"mainPart"+ (lightTheme? "" : " dark")}>
            <SideBar/>
            <Outlet/>

        </div>
    )
}

export default MainPart;