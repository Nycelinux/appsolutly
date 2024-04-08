import React, {useContext, useEffect, useState} from "react";
import AccountCircle from "../assets/images/accountCircle.png";
import PersonAdd from "../assets/images/PersonAdd.png";
import GroupAdd from "../assets/images/groupAdd.png";
import Logout from "../assets/images/logout.svg";
import SearchIcon from "../assets/images/search.svg";
import home from "../assets/images/home.png";
import DarkMode from "../assets/images/dark_mode.svg";
import "./mainPart.css";
import LightMode from "../assets/images/light_mode_FILL0_wght400_GRAD0_opsz24.svg";
import ConversationContainer from "./conversationContainer";
import {Navigate, useNavigate} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import {toggleTheme} from "../Features/SliceTheme";
import Add from "../assets/images/add.png";
import {refreshContext} from "./MainPart";

function SideBar() {
    const [conversations, setConversations] = useState([]);
    const navigate = useNavigate(); // Änderung hier
    const dispatch=useDispatch();

    const lightTheme=useSelector((state)=>state.themeKey);
    const {refresh,setRefresh}=useContext(refreshContext);
    console.log("Context API : refresh : ", refresh);
    const userData = JSON.parse(localStorage.getItem("userData"));
    const handleUserClick = (userId, username) => {
        navigate(`/chat/${userId}`, { state: { username: username } }); // Änderung hier
    };

    useEffect(() => {
        const fetchConversations = async () => {
            try {
                const response = await fetch("http://localhost:5000/chat/");
                if (!response.ok) {
                    throw new Error("Failed to fetch conversations");
                }
                const data = await response.json();
                setConversations(data);
            } catch (error) {
                console.error("Error fetching conversations:", error);
            }
        };
        fetchConversations();
    }, []);

    return (
        <div className="sideBar">
            <div className={"sideBar-header" + (lightTheme? "" : " dark")}>
                <div className="profileButton">
                    <a href="#"><img src={AccountCircle} alt="Profile"/></a>
                </div>
                <div className="addButton" >
                    <button onClick={()=>{navigate("./home")}}><img src={home} alt="Home"/></button>
                    <button onClick={()=>{navigate("./users")}}><img src={PersonAdd} alt="Person hinzufügen"/></button>
                    <button onClick={()=>{navigate("./groups")}}><img src={GroupAdd} alt="Gruppe Hinzufügen "/></button>
                    <button onClick={()=>{navigate("./createGroups")}}><img src={Add} alt="Gruppe Hinzufügen "/></button>
                    <button onClick={()=> {
                        dispatch(toggleTheme())
                    }}><img src={(lightTheme? DarkMode: LightMode)} alt="Dark or Light Mode"/></button>
                    <button onClick={()=>{
                        localStorage.removeItem("userData");
                        navigate("/");
                    }}><img src={Logout} alt="Logout "/></button>
                </div>
            </div>


            <div className="sideBar-searchBar">
                <div className="searchIcon">
                    <img src={SearchIcon} alt="Search" />
                </div>
                <div className="inputSearch">
                    <input placeholder="search" />
                </div>
            </div>
            <div className="sideBar-lastChat">
                {conversations.map((conversation, index) => {
                    return (
                        <div
                            key={index}
                            className="conversationContainer"
                            onClick={() =>
                                handleUserClick(
                                    conversation._id,
                                    conversation.users[1].name
                                )
                            }
                        >
                            <p className="conversationIcon">
                                {conversation.users[1].name[0]}
                            </p>
                            <p className="conversationTitle">
                                {conversation.users[1].name}
                            </p>
                            {conversation.latestMessage === undefined ? (
                                <p className="conversationLastMessage">
                                    No previous Message, click to start a new
                                    chat
                                </p>
                            ) : (
                                <p className="conversationLastMessage">
                                    {conversation.latestMessage.content}
                                </p>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default SideBar;
