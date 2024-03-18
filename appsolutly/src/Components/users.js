import "./users.css";
import React from "react";
import logo from "../assets/images/chat.png"
import SearchIcon from "../assets/images/search.svg";
import "./mainPart.css";
function Users(){
    return(
        <div className="myUsers">
            <div className="myUsersHeader">
                <img src={logo} alt="Profile" style={{height:"2rem", width:"2rem",marginLeft:"18px"}}/>
                <p className="myUsersTitle">users online</p>
            </div>

            <div className="myUsersSearchBar">
                <div className="myUsersSearchIcon">
                    <img src={SearchIcon} alt="Search"/>
                </div>
                <div className="myUsersInputSearch">
                    <input placeholder="search"/>
                </div>
            </div>
            <div className="myUsersConversations">
                <div className="UsersListItem">
                        <p className="conversationIcon">I</p>
                        <p className="conversationTitle">Test Groups</p>
                </div>
                <div className="UsersListItem">
                        <p className="conversationIcon">I</p>
                        <p className="conversationTitle">Test Groups</p>
                </div>
                <div className="UsersListItem">
                        <p className="conversationIcon">I</p>
                        <p className="conversationTitle">Test Groups</p>
                </div>
                <div className="UsersListItem">
                        <p className="conversationIcon">I</p>
                        <p className="conversationTitle">Test Groups</p>
                </div>
                <div className="UsersListItem">
                        <p className="conversationIcon">I</p>
                        <p className="conversationTitle">Test Groups</p>
                </div>
                <div className="UsersListItem">
                        <p className="conversationIcon">I</p>
                        <p className="conversationTitle">Test Groups</p>
                </div>
            </div>

        </div>
    );
}

export default Users;