import React from "react";
import "./mainPart.css";
import SideBar from "./sideBar";
import ChatArea from "./chatArea";

function MainPart(){
    return(
        <div className="mainPart">
            <SideBar/>
            <ChatArea/>
        </div>
    )
}

export default MainPart;