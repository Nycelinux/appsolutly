import React from "react";
import logo from "../assets/images/live-chat.png";
import "./LandingPage.css";

function LandingPage(){
    return(
        <div className="LandingPageContainer">
            Welcome
            <img src={logo} alt="logo" className="LandingLogo"/>
            <p>Communicate <em>appsolutly</em> with friends- view and Text directly to People in the chat Rooms</p>
        </div>
    )
}

export default LandingPage;