import React, {useState} from "react";
import "./mainPart.css";
import SideBar from "./sideBar";
import ChatArea from "./chatArea";
import ConversationsContainer from "./conversationContainer";
import LandingPage from "./LandingPage";
import {Outlet} from "react-router-dom";

function MainPart(){


    return(
        <div className="mainPart">
            <SideBar conversations={conversations}/>
            <Outlet/>
        </div>
    )
}

export default MainPart;