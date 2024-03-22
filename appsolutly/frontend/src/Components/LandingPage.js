import React from "react";
import logo from "../assets/images/live-chat.png";
import "./LandingPage.css";
import {useSelector} from "react-redux";

function LandingPage(){
    const lightTheme=useSelector((state)=>state.themeKey);
    return(
        <div className={"LandingPageContainer"+ (lightTheme? "" : " dark")}>
            Welcome
            <img src={logo} alt="logo" className="LandingLogo"/>
            <p>Communicate <em>appsolutly</em> with friends- view and Text directly to People in the chat Rooms</p>
        </div>
    )
}

export default LandingPage;