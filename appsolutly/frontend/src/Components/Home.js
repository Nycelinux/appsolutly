import React from "react";
import logo from "../assets/images/live-chat.png";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import CatImage from "./API/DashboardCatImage";
import DashboardJoke from "./API/DashboardJoke";

function Home() {
    const lightTheme = useSelector((state) => state.themeKey);
    const userData = JSON.parse(localStorage.getItem("userData"));
    console.log(userData);
    const navigate = useNavigate();
    if (!userData) {
        console.log("User not Authenticated");
        navigate("/");
    }

    return (
        <div className={"welcomeContainer" + (lightTheme ? "" : " dark")}>


            <div className="flex flex-col items-center">
                <CatImage/>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <DashboardJoke/>
            </div>
        </div>
    );
}

export default Home;