import React from "react";
import Delete from "../assets/images/deleteIcon.svg";
import Send from "../assets/images/send.png";
import MyMessage from "./myMessage";
import OtherMessage from "./otherMessage";
import "./mainPart.css";
import ConversationContainer from "./conversationContainer";
function ChatArea(props){
    return(
        <div className="chatArea">
            <div className="chatAreaHeader">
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
            <div className="chatAreaTextInput">
                <input placeholder="Type a message..."/>
                <div className="sendButton">
                    <a href="#"><img src={Send} alt="send"/></a>
                </div>
            </div>
        </div>

    )
}

export default ChatArea;