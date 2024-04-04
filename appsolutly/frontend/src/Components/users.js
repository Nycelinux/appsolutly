import "./users.css";
import React, {useContext, useEffect, useState} from "react";
import logo from "../assets/images/chat.png"
import {ReactComponent as MyUserSearchIcon} from "../assets/images/search.svg";
import "./mainPart.css";
import {useDispatch, useSelector} from "react-redux";
import {useNavigate, useNavigation} from "react-router-dom";
import axios from "axios";
import {motion,AnimatePresence} from "framer-motion";
import {refreshContext} from "./MainPart";
//import BaseUri from "../envHelper";
import {sidebarRefreshFun} from "../Features/sideBarRefresh";
import refreshButton from "../assets/images/refreshButton.png";
import {useAuthContext} from "./LoginAnSignUp/useAuthorizationContext";

function Users(){
    const lightTheme=useSelector((state)=>state.themeKey);
    const {refresh,setRefresh}=useContext(refreshContext);
    const [users,setUsers]=useState([]);
    const {user} = useAuthContext();
    const navigate=useNavigate();
    const dispatch = useDispatch();

    if(!user){
        console.log("user not authenticated");
        navigate("/");//vorher (-1)
    }

    /*useEffect(()=>{
        console.log("users refreshed");
        const config={
            headers:{
                Authorization:`Bearer ${userData.data.token}`,

            },
        };
        axios.get(`${BaseUri()}/user/fetchUsers`,config).then((data)=>{
        console.log("user data from API ", data);
        setUsers(data.data);
    });
    },[refresh]);*/

    useEffect(() => {
        if (user) {
            const fetchedUsersData = async () => {
                try {
                    const userData = user.data;
                    const response = await fetch(`http://localhost:5000/user/fetchUsers`, {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${userData.token}`,
                        },
                    });
                    const fetchedUsers = await response.json();
                    console.log("FetchedUsers: ", fetchedUsers);
                    setUsers(fetchedUsers);
                } catch (error) {
                    console.error("Can't fetch conversation due to error: ", error);
                }
            };
            fetchedUsersData();
        }
    }, [user]);

    return(
    <AnimatePresence>
        <motion.div>
            <div className={"myUsersHeader"+ (lightTheme? "" : " dark")}>
                <img src={logo} alt="Profile" style={{height:"2rem", width:"2rem",marginLeft:"18px"}}/>
                <p className="myUsersTitle">users online</p>
                <button className={"refreshButton" + (lightTheme ? "" : " dark")}
                        onClick={() => {
                            setRefresh(!refresh);
                        }}>
                    <img className="refreshButton" src={refreshButton} alt="no refresh image Found"/>
                </button>
            </div>

            <div className={"myUsersSearchBar" + (lightTheme? "" : " dark")}>
                <div className="myUsersSearchIcon">
                    <MyUserSearchIcon fill={(lightTheme?"black" : "floralwhite")}/>
                </div>
                <div className="myUsersInputSearch">
                    <input placeholder="search"/>
                </div>
            </div>


            <div className="myUsers">
                {users.map((user,index)=>{
                    return(
                        <motion.div
                            whileHover={{scale:1.01}}
                            whileTap={{scale:0.98}}
                            key={index}
                            className={"listItem"+ (lightTheme? "" : " dark")}
                            onClick={async()=>{
                                console.log("creating chat with ", user.name);
                                /*const config= {
                                    headers: {
                                        Authorization: `Bearer ${userData.token}`,
                                    },
                                };
                                axios.post(`http://localhost:5000/chat`,{userId:user._id},config);
                                dispatch(sidebarRefreshFun());*/

                                try {
                                    const userData = user.data;
                                    const response = await fetch(`http://localhost:5000/chat`, {
                                        method: "POST",
                                        headers: {
                                            "Content-Type": "application/json",
                                            Authorization: `Bearer ${userData.token}`,
                                        },
                                        body:JSON.stringify({userId: user._id}),
                                    });
                                    if(!response.ok) {
                                        throw new Error(`HTTP error, status: ${response.status}`)
                                    }
                                    dispatch(sidebarRefreshFun());
                                } catch (error) {
                                    console.error("Can't fetch chat due to error: ", error);
                                }

                            }}>

                            <p className={"conversationIcon"+ (lightTheme? "" : " dark")}>I</p>
                            <p className={"conversationTitle"+ (lightTheme? "" : " dark")}>{user.name}</p>
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    </AnimatePresence>
    )
}

export default Users;