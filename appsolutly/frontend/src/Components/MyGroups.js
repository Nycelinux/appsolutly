import React, {useContext, useEffect, useState} from "react";
import "./MyGroups.css";
import logo from "../assets/images/chat.png"
import SearchIcon from "../assets/images/search.svg";
import {useDispatch, useSelector} from "react-redux";
import {motion,AnimatePresence} from "framer-motion";
import axios from "axios";
import {refreshContext} from "./MainPart";
import {sidebarRefreshFun} from "../Features/sideBarRefresh";
import {useNavigate} from "react-router-dom";
import BaseUri from "../envHelper";
import {useAuthContext} from "./LoginAnSignUp/useAuthorizationContext";

function MyGroups(){
    const lightTheme=useSelector((state)=>state.themeKey);
    //const { refresh, setRefresh } = useContext(refreshContext);

    const dispatch = useDispatch();
    const [groups, setGroups] = useState([]);
    //const userData = JSON.parse(localStorage.getItem("userData"));
    // console.log("Data from LocalStorage : ", userData);
    const navigate = useNavigate();
    const {user} = useAuthContext();

    if (!user) {
        console.log("User not Authenticated");
        navigate("/");
    }

    /*const user = userData.data;
    useEffect(() => {
        console.log("Users refreshed : ", user.token);
        const config = {
            headers: {
                Authorization: `Bearer ${user.token}`,
            },
        };

        axios
            .get(`${BaseUri()}/chat/fetchGroups`, config)
            .then((response) => {
                console.log("Group Data from API ", response.data);
                SetGroups(response.data);
            });
    }, [refresh]);*/


    useEffect(() => {
        if (user) {
            const fetchGroupData = async () => {
                try {
                    const userData = user.data;
                    const response = await fetch(`http://localhost:5000/chat/fetchGroups`, {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${userData.token}`,
                        },
                    });
                    const groups = await response.json();
                    console.log("Data refresh in sidebar ", groups);
                    setGroups(groups);
                } catch (error) {
                    console.error("Can't fetch conversation due to error: ", error);
                }
            };
            fetchGroupData();
        }
    }, [user]);


    return(
        <AnimatePresence>
            <motion.div initial={{opacity:0,scale:0}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0}} transition={{ease:"anticipate",duration:0.5}} className="myGroups">
                <div className={"myGroupsHeader"+ (lightTheme? "" : " dark")}>
                    <img src={logo} alt="Profile" style={{height:"2rem", width:"2rem",marginLeft:"18px"}}/>
                    <p className={"myGroupsTitle"+ (lightTheme ? "" : " dark")}>groups available</p>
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
                    {groups.map((group,index)=>{
                        return(
                            <motion.div
                                whileHover={{scale:1.05}}
                                className={"listItem"+ (lightTheme? "" : " dark")}
                                whileTap={{scale:0.98}}
                                key={index}
                                onClick={()=>{
                                    console.log("Creating chat with group", group.name);
                                    dispatch(sidebarRefreshFun());
                                }}>
                                <p className={"conversationIcon"+ (lightTheme? "" : " dark")}>T</p>
                                <p className={"conversationTitle"+ (lightTheme? "" : " dark")}>{group.chatName}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}

export default MyGroups;