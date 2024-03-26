import React, {useState} from "react";
import AccountCircle from "../assets/images/accountCircle.png";
import PersonAdd from "../assets/images/PersonAdd.png";
import DarkMode from "../assets/images/dark_mode.svg";
import GroupAdd from "../assets/images/groupAdd.png";
import Logout from "../assets/images/logout.svg";
import "./mainPart.css";
import LightMode from "../assets/images/light_mode_FILL0_wght400_GRAD0_opsz24.svg";
import {ReactComponent as SearchIcon} from "../assets/images/search.svg";
import ConversationContainer from "./conversationContainer";
import {Navigate, useNavigate} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import {toggleTheme} from "../Features/SliceTheme";
import Add from "../assets/images/add.png"
import {useLogout} from "./LoginAnSignUp/useLogout";

function SideBar(){
    const dispatch=useDispatch();
    const {logout}=useLogout();

    const lightTheme=useSelector((state)=>state.themeKey);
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
    const navigate = useNavigate();
    const handleLogout=()=>{
        logout();
        navigate("/");
    };
    return(
        <div className="sideBar">
            <div className={"sideBar-header" + (lightTheme? "" : " dark")}>
                <div className="profileButton">
                    <a href="#"><img src={AccountCircle} alt="Profile"/></a>
                </div>
                <div className="addButton" >
                    <button onClick={()=>{navigate("./users")}}><img src={PersonAdd} alt="Person hinzufügen"/></button>
                    <button onClick={()=>{navigate("./groups")}}><img src={GroupAdd} alt="Gruppe Hinzufügen "/></button>
                    <button onClick={()=>{navigate("./createGroups")}}><img src={Add} alt="Gruppe Hinzufügen "/></button>
                    <button onClick={()=> {
                        dispatch(toggleTheme())
                    }}><img src={(lightTheme? DarkMode: LightMode)} alt="Dark or Light Mode"/></button>
                    <button onClick={handleLogout}><img src={Logout} alt="Logout "/></button>
                </div>
            </div>

            <div className={"sideBar-searchBar" + (lightTheme? "" : " dark")}>
                <div className="searchIcon">
                    <SearchIcon fill={(lightTheme?"black" : "floralwhite")}/>
                </div>
                <div className="inputSearch">
                    <input placeholder="search"/>
                </div>
            </div>
            <div className={"sideBar-lastChat"+ (lightTheme? "" : " dark")}>
                {conversations.map((conversation,index)=> (
                    <ConversationContainer key={conversation.name} {...conversation}/>
            ))}
            </div>
        </div>
    );
}

export default SideBar;