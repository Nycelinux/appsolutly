import React from "react";
import "./mainPart.css";
import {useSelector} from "react-redux";
function MyMessage(){
    var props2={name:"Me",message:"This is a test messsage too"};
    return(
        <div className="myMessage">
            <div className="messageBox">
                <p>{props2.message}</p>
                <p className="SelfTimestamp">12:00am</p>
            </div>
        </div>
    );
}

export default MyMessage;