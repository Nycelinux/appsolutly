import React, {useState} from "react";
import AccountCircle from "../assets/images/accountCircle.png";
import PersonAdd from "../assets/images/PersonAdd.png";
import DarkMode from "../assets/images/dark_mode.svg";
import GroupAdd from "../assets/images/groupAdd.png";
import SearchIcon from "../assets/images/search.svg";
import "./mainPart.css";
import ConversationContainer from "./conversationContainer";

function SideBar(){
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
            timeStamp:"today",
        },
        {
            name:"Test4",
            lastMessage:"latest message4",
            timeStamp:"yesterday",
        },
    ]);

    return(
        <div className="sideBar">
            <div className="sideBar-header">
                <div className="profileButton">
                    <a href="#"><img src={AccountCircle} alt="Profile"/></a>
                </div>
                <div className="addButton">
                    <a href="#"><img src={PersonAdd} alt="Person hinzufügen"/></a>
                    <a href="#" ><img src={GroupAdd} alt="Gruppe Hinzufügen "/></a>
                    <a href="#"><img src={DarkMode} alt="Dark Mode"/></a>
                </div>
            </div>

            <div className="sideBar-searchBar">
                <div className="searchIcon">
                    <img src={SearchIcon} alt="Search"/>
                </div>
                <div className="inputSearch">
                    <input placeholder="search"/>
                </div>
            </div>
            <div className="sideBar-lastChat">
                {conversations.map((conversation,index)=> (
                    <ConversationContainer key={index} props={conversation}/>
            ))}
            </div>
        </div>
    );
}

export default SideBar;