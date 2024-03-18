import React from "react";
import {useNavigate} from "react-router-dom";

function ConversationsContainer({name,lastMessage,timeStamp}){
    const navigate=useNavigate();
    return(
        <div className="conversationContainer" onClick={()=>navigate("chat")}>

            <p className="conversationIcon">{name[0]}</p>
            <p className="conversationTitle">{name}</p>
            <p className="conversationLastMessage">{lastMessage}</p>
            <p className="conversationTimestamp">{timeStamp}</p>

        </div>
    )
}

export default ConversationsContainer;