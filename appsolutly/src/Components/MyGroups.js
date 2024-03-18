import React from "react";
import "./MyGroups.css";
import logo from "../assets/images/chat.png"
import SearchIcon from "../assets/images/search.svg";
function MyGroups(){
    return(
        <div className="myGroups">
            <div className="myGroupsHeader">
                <img src={logo} alt="Profile" style={{height:"2rem", width:"2rem",marginLeft:"18px"}}/>
                <p className="myGroupsTitle">users online</p>
            </div>

            <div className="myGroupsSearchBar">
                <div className="myGroupsSearchIcon">
                    <img src={SearchIcon} alt="Search"/>
                </div>
                <div className="myGroupsInputSearch">
                    <input placeholder="search"/>
                </div>
                <div className="myGroupsConversations">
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
        </div>
    );
}

export default MyGroups;