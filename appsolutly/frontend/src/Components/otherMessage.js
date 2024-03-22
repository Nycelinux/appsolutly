import React from "react";
import "./mainPart.css";
import {useSelector} from "react-redux";

function OtherMessage(){
    var props1={name:"RandUser",message:"This is a test messsage"};
    return(
        <div className="otherMessage">
            <div className="conversationContainer">
                <p className="conversationIcon">{props1.name[0]}</p>
                <div className="otherTextContent">
                    <p className="conversationTitle">{props1.name}</p>
                    <p className="conversationLastMessage">{props1.message}</p>
                    <p className="conversationSelfTimestamp">12:00am</p>
                </div>
            </div>
        </div>
    );
}

export default OtherMessage;