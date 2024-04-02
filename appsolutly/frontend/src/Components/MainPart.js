import React,{ createContext,useState} from "react";
import "./mainPart.css";
import SideBar from "./sideBar";
import {Outlet, useNavigate} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import CatImage from "./API/DashboardCatImage";
import DashboardJoke from "./API/DashboardJoke";
import {motion} from "framer-motion";
import logo from "../assets/images/live-chat.png";

export const refreshContext=createContext();
function MainPart(){
    const dispatch=useDispatch();
    const lightTheme=useSelector((state)=>state.themeKey);
    const [refresh,setRefresh]=useState(true);
    const userData = JSON.parse(localStorage.getItem("userData"));
    console.log(userData);
    const navigate = useNavigate();
    if (!userData) {
        console.log("User not Authenticated");
        navigate("/");
    }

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