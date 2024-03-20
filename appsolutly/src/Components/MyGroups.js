import React from "react";
import "./MyGroups.css";
import logo from "../assets/images/chat.png"
import SearchIcon from "../assets/images/search.svg";
import {useSelector} from  "react-redux";
function MyGroups(){
    const lightTheme=useSelector((state)=>state.themeKey);
    return(
        <div className="myGroups">
            <div className={"myGroupsHeader"+ (lightTheme? "" : " dark")}>
                <img src={logo} alt="Profile" style={{height:"2rem", width:"2rem",marginLeft:"18px"}}/>
                <p className="myGroupsTitle">users online</p>
            </div>

            <div className={"myGroupsSearchBar"+ (lightTheme? "" : " dark")}>
                <div className="myGroupsSearchIcon">
                    <img src={SearchIcon} alt="Search"/>
                </div>
                <div className="myGroupsInputSearch">
                    <input placeholder="search"/>
                </div>
            </div>

            <div className={"myGroupsConversations"+ (lightTheme? "" : " dark")}>
                    <div className="listItem">
                        <p className="conversationIcon">I</p>
                        <p className="conversationTitle">Test Groups</p>
                    </div>
                    <div className="listItem">
                        <p className="conversationIcon">I</p>
                        <p className="conversationTitle">Test Groups</p>
                    </div>
                    <div className="listItem">
                        <p className="conversationIcon">I</p>
                        <p className="conversationTitle">Test Groups</p>
                    </div>
                    <div className="listItem">
                        <p className="conversationIcon">I</p>
                        <p className="conversationTitle">Test Groups</p>
                    </div>
                    <div className="listItem">
                        <p className="conversationIcon">I</p>
                        <p className="conversationTitle">Test Groups</p>
                    </div>

            </div>

        </div>
    );
}

export default MyGroups;