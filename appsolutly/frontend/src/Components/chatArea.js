import React, {useState} from "react";
import Delete from "../assets/images/deleteIcon.svg";
import Send from "../assets/images/send.png";
import MyMessage from "./myMessage";
import OtherMessage from "./otherMessage";
import "./mainPart.css";
import ConversationContainer from "./conversationContainer";
import {useSelector} from "react-redux";
function ChatArea(){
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
    var props=conversations[0];
    return(
        <div className={"chatArea"+(lightTheme? "" : " dark")}>
            <div className={"chatAreaHeader"+ (lightTheme? "" : " dark")}>
                <p className="conversationIcon">{props.name[0]}</p>
                <div className="chatAreaHeaderText">
                    <p className="conversationTitle">{props.name}</p>
                    <p className="conversationTimestamp">{props.timestamp}</p>
                </div>
                <div className="deleteButton">
                    <a href="#"><img src={Delete} alt="Delete"/></a>
                </div>
            </div>

            <div className="chatAreaMessages">
                <MyMessage name="Me" message="This is a test messsage too"/>
                <OtherMessage name="RandUser" message="This is a test messsage"/>
                <MyMessage name="Me" message="This is a test messsage too"/>
                <OtherMessage name="RandUser" message="This is a test messsage"/>
            </div>
            <div className={"chatAreaTextInput"+ (lightTheme? "" : " dark")}>
                <input placeholder="Type a message..."/>
                <div className="sendButton">
                    <a href="#"><img src={Send} alt="send"/></a>
                </div>
            </div>
        </div>

    )
}

export default ChatArea;