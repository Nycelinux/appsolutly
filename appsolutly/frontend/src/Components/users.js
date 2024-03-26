import "./users.css";
import React from "react";
import logo from "../assets/images/chat.png"
import {ReactComponent as MyUserSearchIcon} from "../assets/images/search.svg";
import "./mainPart.css";
import {useSelector} from "react-redux";
function Users(){
    const lightTheme=useSelector((state)=>state.themeKey);
    return(
        <div className="myUsers">
            <div className={"myUsersHeader"+ (lightTheme? "" : " dark")}>
                <img src={logo} alt="Profile" style={{height:"2rem", width:"2rem",marginLeft:"18px"}}/>
                <p className="myUsersTitle">users online</p>
            </div>

            <div className={"myUsersSearchBar" + (lightTheme? "" : " dark")}>
                <div className="myUsersSearchIcon">
                    <MyUserSearchIcon fill={(lightTheme?"black" : "floralwhite")}/>
                </div>
                <div className="myUsersInputSearch">
                    <input placeholder="search"/>
                </div>
            </div>
            <div className={"MyUsersConversations"+ (lightTheme? "" : " dark")}>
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