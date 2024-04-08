import React, {useContext, useEffect, useState} from "react";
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
import Add from "../assets/images/add.png";
import home from "../assets/images/home.png";
import { useHistory } from "react-router-dom";
import {refreshContext} from "./MainPart";


function SideBar(){
    const dispatch=useDispatch();

    const lightTheme=useSelector((state)=>state.themeKey);
    const [conversations, setConversations]=useState([]);
    const {refresh,setRefresh}=useContext(refreshContext);
    console.log("Context API : refresh : ", refresh);

    const navigate = useNavigate();
    const userData = JSON.parse(localStorage.getItem("userData"));
    /*const handleLogout=()=>{
        logout();
        return <Navigate replace to="/"/>;
    };*/
    const history = useHistory();

    const handleUserClick = (userId, username) => {
        history.push(`/chat/${userId}`, { username: username });
    };

   /* useEffect(() => {
        if (user) {
            const fetchUserData = async () => {
                try {
                    const userData = user.data;
                    const response = await fetch(`http://localhost:5000/chat/`, {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${userData.token}`,
                        },
                    });
                    const conversations = await response.json();
                    console.log("Data refresh in sidebar ", conversations);
                    setConversations(conversations);
                } catch (error) {
                    console.error("Can't fetch conversation due to error: ", error);
                }
            };
            fetchUserData();
        }
    }, [user]);*/
    /*if (!userData) {
        console.log("User not Authenticated");
        navigate("/");
        return null;
    }

    const user = userData.data;
    useEffect(() => {
        // console.log("Sidebar : ", user.token);
        const config = {
            headers: {
                Authorization: `Bearer ${user.token}`,
            },
        };

        fetch("http://localhost:5000/chat/", config)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("network response not ok");
                }
                return response.json();
            })
            .then((data)=>{
                console.log("Data refresh in sidebar ", data);
                setConversations(data);
                // setRefresh(!refresh);
            })
            .catch((error)=>{
                console.error("can't fetch conversation due to error: ",error);
            });
    }, [refresh]);*/
    if (!userData) {
        return null;
    }
    const user = userData.data;

    useEffect(() => {
        if (!userData) {
            console.log("User not Authenticated");
            navigate("/");
        } else {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            fetch("http://localhost:5000/chat/", config)
                .then((response) => {
                    if (!response.ok) {
                        throw new Error("network response not ok");
                    }
                    return response.json();
                })
                .then((data) => {
                    console.log("Data refresh in sidebar ", data);
                    setConversations(data);
                })
                .catch((error) => {
                    console.error("can't fetch conversation due to error: ", error);
                });
        }
    }, [refresh, navigate, userData, user]);

    if (!userData) {
        return null;
    }


    return(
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

            <div className={"sideBar-searchBar" + (lightTheme? "" : " dark")}>
                <div className="searchIcon">
                    <SearchIcon fill={(lightTheme?"black" : "floralwhite")}/>
                </div>
                <div className="inputSearch">
                    <input placeholder="search"/>
                </div>
            </div>
            <div className={"sideBar-lastChat"+ (lightTheme? "" : " dark")}>
                {conversations.map((conversation,index)=> {
                    return (
                        <div key={index} className="conversationContainer" onClick={()=>handleUserClick(conversation._id, conversation.users[1].name)}>
                            <p className={"conversationIcon"+ (lightTheme? "" : " dark")}>{conversation.users[1].name[0]}</p>
                            <p className={"conversationTitle"+ (lightTheme? "" : " dark")}>{conversation.users[1].name}</p>
                            {conversation.latestMessage===undefined?(
                                <p className="conversationLastMessage">No previous Message, click to start a new chat</p>
                            ):(
                                <p className="conversationLastMessage">{conversation.latestMessage.content}</p>
                            )}
                        </div>
                    );
                }

            )}
            </div>
        </div>
    );
}

export default SideBar;