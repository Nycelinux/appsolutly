import React, { useContext, useEffect, useState } from "react";
import "./MyGroups.css";
import logo from "../assets/images/chat.png";
import SearchIcon from "../assets/images/search.svg";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { refreshContext } from "./MainPart";
import { sidebarRefreshFun } from "../Features/sideBarRefresh";
import { useNavigate } from "react-router-dom";
import BaseUri from "../envHelper";

function MyGroups() {
    const lightTheme = useSelector((state) => state.themeKey);
    const { refresh, setRefresh } = useContext(refreshContext);

    const dispatch = useDispatch();
    const [groups, setGroups] = useState([]);
    const userData = JSON.parse(localStorage.getItem("userData"));
    const navigate = useNavigate();

    useEffect(() => {
        if (!userData) {
            console.log("User not Authenticated");
            navigate("/");
        } else {
            const user = userData.data;
            console.log("Users refreshed : ", user.token);
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            fetch("http://localhost:5000/chat/fetchGroups", config)
                .then((response) => {
                    if (!response.ok) {
                        throw new Error("Network response was not ok");
                    }
                    return response.json();
                })
                .then((data) => {
                    console.log("Group Data from API ", data);
                    setGroups(data);
                })
                .catch((error) => {
                    console.error("There was a problem fetching the groups: ", error);
                });
        }
    }, [refresh, userData, navigate]);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ ease: "anticipate", duration: 0.5 }}
                className="myGroups"
            >
                <div className={"myGroupsHeader" + (lightTheme ? "" : " dark")}>
                    <img
                        src={logo}
                        alt="Profile"
                        style={{ height: "2rem", width: "2rem", marginLeft: "18px" }}
                    />
                    <p className={"myGroupsTitle" + (lightTheme ? "" : " dark")}>
                        groups available
                    </p>
                </div>

                <div className={"myGroupsSearchBar" + (lightTheme ? "" : " dark")}>
                    <div className="myGroupsSearchIcon">
                        <img src={SearchIcon} alt="Search" />
                    </div>
                    <div className="myGroupsInputSearch">
                        <input placeholder="search" />
                    </div>
                </div>

                <div className={"myGroupsConversations" + (lightTheme ? "" : " dark")}>
                    {groups.map((group, index) => {
                        return (
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className={"listItem" + (lightTheme ? "" : " dark")}
                                whileTap={{ scale: 0.98 }}
                                key={index}
                                onClick={() => {
                                    console.log("Creating chat with group", group.name);
                                    dispatch(sidebarRefreshFun());
                                }}
                            >
                                <p className={"conversationIcon" + (lightTheme ? "" : " dark")}>T</p>
                                <p className={"conversationTitle" + (lightTheme ? "" : " dark")}>{group.chatName}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}

export default MyGroups;
