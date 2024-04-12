import "./users.css";
import React, { useContext, useEffect, useState } from "react";
import logo from "../assets/images/chat.png"
import { ReactComponent as MyUserSearchIcon } from "../assets/images/search.svg";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { refreshContext } from "./MainPart";
import refreshButton from "../assets/images/refreshButton.png";
import {sidebarRefreshFun} from "../Features/sideBarRefresh";

function Users() {
    const lightTheme = useSelector((state) => state.themeKey);
    const { refresh, setRefresh } = useContext(refreshContext);
    const [users, setUsers] = useState([]);
    const userData = JSON.parse(localStorage.getItem("userData"));
    const navigate = useNavigate();
    const dispatch = useDispatch();

    if (!userData) { 
        console.log("user not authenticated");
        navigate(-1);
    }

    useEffect(() => {
        console.log("users refreshed");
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
            fetch("http://localhost:5000/user/fetchUsers", config)
                .then((response) => {
                    if (!response.ok) {
                        throw new Error("Network response was not ok");
                    }
                    return response.json();
                })
                .then((data) => {
                    console.log("user data from API ", data);
                    const filteredUsers = data.filter((user) => user._id !== userData.data._id);
                    setUsers(filteredUsers);
                })
                .catch((error) => {
                    console.error("Fetch error:", error);
                });
        }
    }, [refresh]);


    const handleUserClick = (userId, username) => {
        console.log("creating chat with user Id: ", userId);
        console.log("creating chat with user name: ", username);
        const config = {
            headers: {
                Authorization: `Bearer ${userData.data.token}`,
            },
        };
        fetch("http://localhost:5000/chat/createChat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                ...config.headers,
            },
            body: JSON.stringify({ userId, username }),
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("network not working, not my fault");
                }
                dispatch(sidebarRefreshFun());
                navigate(`/app/chat/${userId}&${username}`);
            })
            .catch((error) => {
                console.error("Fetch error:", error);
            });
    }

    return (
        <AnimatePresence>
            <motion.div>
                <div className={"myUsersHeader" + (lightTheme ? "" : " dark")}>
                    <img src={logo} alt="Profile" style={{ height: "2rem", width: "2rem", marginLeft: "18px" }} />
                    <p className="myUsersTitle">users online</p>
                    <button className={"refreshButton" + (lightTheme ? "" : " dark")}
                            onClick={() => {
                                setRefresh(!refresh);
                            }}>
                        <img className="refreshButton" src={refreshButton} alt="no refresh image Found" />
                    </button>
                </div>

                <div className={"myUsersSearchBar" + (lightTheme ? "" : " dark")}>
                    <div className="myUsersSearchIcon">
                        <MyUserSearchIcon fill={(lightTheme ? "black" : "floralwhite")} />
                    </div>
                    <div className="myUsersInputSearch">
                        <input placeholder="search" />
                    </div>
                </div>

                <div className="myUsers">
                    {users.map((user, index) => {
                        return (
                            <motion.div
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.98 }}
                                key={index}
                                className={"listItem" + (lightTheme ? "" : " dark")}
                                onClick={() => handleUserClick(user._id, user.name)}>

                                <p className={"conversationIcon" + (lightTheme ? "" : " dark")}>I</p>
                                <p className={"conversationTitle" + (lightTheme ? "" : " dark")}>{user.name}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}

export default Users;
