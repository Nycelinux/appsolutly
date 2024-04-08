import React, { useContext, useEffect, useRef, useState } from "react";
import Delete from "../assets/images/deleteIcon.svg";
import Send from "../assets/images/send.png";
import MyMessage from "./myMessage";
import OtherMessage from "./otherMessage";
import { useSelector } from "react-redux";
import { refreshContext } from "./MainPart";
import { useParams } from "react-router-dom";
import Skeleton from "@mui/material/Skeleton";

function ChatArea() {
    const lightTheme = useSelector((state) => state.themeKey);
    const [messageContent, setMessageContent] = useState("");
    const messagesEndRef = useRef(null);

    const { username, id: userId } = useParams();
    const userData = JSON.parse(localStorage.getItem("userData"));
    const [allMessages, setAllMessages] = useState([]);
    const { refresh, setRefresh } = useContext(refreshContext);
    const [loaded, setLoaded] = useState(false);
    const [chatUser, setChatUser] = useState("");

    const fetchChatData = async () => {
        try {
            const response = await fetch(`http://localhost:5000/message/${userId}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${userData.data.token}`,
                },
            });
            if (!response.ok) {
                throw new Error("Failed to fetch chat messages");
            }
            const data = await response.json();
            setAllMessages(data.messages.reverse());
            setChatUser(data.user.name);
            setLoaded(true);
        } catch (error) {
            console.error("Error fetching chat messages:", error);
        }
    };

    const sendMessage = async () => {
        try {
            const response = await fetch("http://localhost:5000/message/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${userData.data.token}`,
                },
                body: JSON.stringify({
                    content: messageContent,
                    chatId: userId,
                }),
            });
            if (!response.ok) {
                throw new Error("Failed to send message");
            }
            setMessageContent("");
            setRefresh(!refresh);
        } catch (error) {
            console.error("Error sending message:", error);
        }
    };

    useEffect(() => {
        if (!userData) {
            return;
        }
        fetchChatData();
    }, [userId, refresh, userData]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [allMessages]);

    if (!loaded) {
        return (
            <div className="chatAreaSkeleton">
                <Skeleton variant="rectangular" sx={{ width: "100%", height: "100%" }} />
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
                        <a href="#"><img src={Delete} alt="Delete" /></a>
                    </div>
                </div>

                <div className={"chatAreaMessages" + (lightTheme ? "" : " dark")}>
                    {allMessages.map((message, index) => {
                        if (message.sender._id === userData.data.userId) {
                            return <MyMessage key={index} props={message} />;
                        } else {
                            return <OtherMessage key={index} props={message} />;
                        }
                    })}
                    <div ref={messagesEndRef} />
                </div>
                <div className={"chatAreaTextInput" + (lightTheme ? "" : " dark")}>
                    <input
                        placeholder="Type a Message"
                        className={"search-box" + (lightTheme ? "" : " dark")}
                        value={messageContent}
                        onChange={(e) => setMessageContent(e.target.value)}
                        onKeyDown={(event) => {
                            if (event.code === "Enter") {
                                sendMessage();
                            }
                        }}
                    />
                    <button className={"sendButton" + (lightTheme ? "" : " dark")} onClick={sendMessage}>
                        <img src={Send} alt="send" />
                    </button>
                </div>
            </div>
        );
    }
}

export default ChatArea;
