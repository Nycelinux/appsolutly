import React,{ createContext,useState} from "react";
import "./mainPart.css";
import SideBar from "./sideBar";
import {Outlet} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";


export const refreshContext=createContext();
function MainPart(){
    const dispatch=useDispatch();
    const lightTheme=useSelector((state)=>state.themeKey);
    const [refresh,setRefresh]=useState(true);

    return(
        <div className={"mainPart"+ (lightTheme? "" : " dark")}>
            <refreshContext.Provider value={{refresh:refresh,setRefresh:setRefresh}}>
                <SideBar/>
                <Outlet/>
            </refreshContext.Provider>
        </div>
    )
}

export default MainPart;