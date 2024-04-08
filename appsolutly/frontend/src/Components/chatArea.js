import React, {useContext, useEffect, useRef, useState} from "react";
import Delete from "../assets/images/deleteIcon.svg";
import Send from "../assets/images/send.png";
import MyMessage from "./myMessage";
import OtherMessage from "./otherMessage";
import "./mainPart.css";

import {useSelector} from "react-redux";
import {refreshContext} from "./MainPart";

import {useParams} from "react-router-dom";

import Skeleton from "@mui/material/Skeleton";

function ChatArea() {
    const lightTheme = useSelector((state) => state.themeKey);
    const [messageContent, setMessageContent] = useState("");
    const messagesEndRef = useRef(null);

    const {username, id:userId} = useParams();
    //const [chat_id, chat_user]=userId.split("&");
    const userData = JSON.parse(localStorage.getItem("userData"));
    const [allMessages, setAllMessages] = useState([]);
    const {refresh, setRefresh} = useContext(refreshContext);

    const [loaded, setLoaded] = useState(false);
    const [chatUser, setChatUser] = useState("");


    const fetchChatData=async ()=>{
        try{
            const response= await fetch("http://localhost:5000/chat/createChat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${userData.data.token}`,
                },
                body: JSON.stringify({userId}),
            });
            const data=await response.json();
            setAllMessages(data.messages);
            setChatUser(data.user.name);
            setLoaded(true);
        }catch(error){
            console.error("fetched error chat data: ", error);
        }
    };



    const sendMessage = async() => {
       try{
           const response= await fetch("http://localhost:5000/message/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${userData.data.token}`,
                },
                body: JSON.stringify({
                    content: messageContent,
                    chatId: userId,//vorher userId
                }),
            });
                if(!response.ok){
                    throw new Error("network not working...");
                }
                console.log("Message Fired");
                setMessageContent("");
                setRefresh(!refresh);
            }catch(error){
                console.error("fetched error: ", error);
            }
    };

    useEffect(()=>{
        if(!userData){
            return;
        }
            fetchChatData();
        },
    [userId,refresh, userData]);

    /*useEffect(() => {
        if(!userId){
            console.log("No chat ID provided");
            return;
        }
        console.log("Users refreshed");
        const config = {
            headers: {
                Authorization: `Bearer ${userData.data.token}`,
            },
        };
        fetch(`http://localhost:5000/message/${userId}}` , {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                ...config.headers,
            },
        })
            .then((response) => {
                if(!response.ok) {
                    throw new Error("network not working...");
                }
                return response.json();
            })
            .then((data) => {
                setAllMessages(data.messages);
                setChatUser(data.user.name);
                setLoaded(true);
            })
            .catch((error)=>{
                console.error("fetched error: ",error);
            });
    }, [refresh, userData?.data?.token, userId]);*/

    if (!loaded) {
        return (
            <div
                style={{
                    border: "20px",
                    padding: "10px",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                }}
            >
                <Skeleton
                    variant="rectangular"
                    sx={{width: "100%", borderRadius: "10px"}}
                    height={60}
                />
                <Skeleton
                    variant="rectangular"
                    sx={{
                        width: "100%",
                        borderRadius: "10px",
                        flexGrow: "1",
                    }}
                />
                <Skeleton
                    variant="rectangular"
                    sx={{width: "100%", borderRadius: "10px"}}
                    height={60}
                />
            </div>
        );
    } else {
        return (
            <div className={"chatArea" + (lightTheme ? "" : " dark")}>
                <div className={"chatAreaHeader" + (lightTheme ? "" : " dark")}>
                    <p className={"conversationIcon" + (lightTheme ? "" : " dark")}>{chatUser.charAt(0)}</p>
                    <div className={"chatAreaHeaderText" + (lightTheme ? "" : " dark")}>
                        <p className={"conversationTitle" + (lightTheme ? "" : " dark")}>{chatUser}</p>
                    </div>
                    <div className={"deleteButton" + (lightTheme ? "" : " dark")}>
                        <a href="#"><img src={Delete} alt="Delete"/></a>
                    </div>
                </div>

                <div className={"chatAreaMessages" + (lightTheme ? "" : " dark")}>
                    {allMessages
                        .slice(0)
                        .reverse()
                        .map((message, index) => {
                            const sender = message.sender;
                            const self_id = userData?.data?.userId;
                            if (sender._id === self_id) {
                                // console.log("I sent it ");
                                return <MyMessage props={message} key={index}/>;
                            } else {
                                // console.log("Someone sent it");
                                return <OtherMessage props={message} key={index}/>;
                            }

                        })}
                </div>
                <div ref={messagesEndRef} className="BOTTOM"/>
                <div className={"chatAreaTextInput" + (lightTheme ? "" : " dark")}>
                    <input
                        placeholder="Type a Message"
                        className={"search-box" + (lightTheme ? "" : " dark")}
                        value={messageContent}
                        onChange={(e) => {
                            setMessageContent(e.target.value);
                        }}
                        onKeyDown={(event) => {
                            if (event.code == "Enter") {
                                // console.log(event);
                                sendMessage();
                                setMessageContent("");
                                setRefresh(!refresh);
                            }
                        }}/>
                    <button className={"sendButton" + (lightTheme ? "" : " dark")} onClick={() => {
                        sendMessage();
                        setRefresh(!refresh);
                    }}>
                        <img src={Send} alt="send"/>
                    </button>
                </div>
            </div>

        );
    }
}

export default ChatArea;