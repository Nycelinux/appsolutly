import React, {useState} from "react";
import "./mainPart.css";
import SideBar from "./sideBar";
import ChatArea from "./chatArea";
import ConversationsContainer from "./conversationContainer";
import LandingPage from "./LandingPage";

function MainPart(){
    const [conversations, setConversations]=useState([
        {
            name:"Test1",
            lastMessage:"latest message1",
            timeStamp:"today",
        },
        {
            name:"Test2",
            lastMessage:"latest message2",
            timeStamp:"today",
        },
        {
            name:"Test3",
            lastMessage:"latest message3",
            timeStamp:"yesterday",
        },


    ]);

    return(
        <div className="mainPart">
            <SideBar conversations={conversations}/>
            <LandingPage/>

        </div>
    )
}

export default MainPart;