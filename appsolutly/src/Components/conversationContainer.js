import React from "react";

function ConversationsContainer({name,lastMessage,timeStamp}){
    return(
        <div className="conversationContainer">
            <p className="conversationIcon">{name[0]}</p>
            <p className="conversationTitle">{name}</p>
            <p className="conversationLastMessage">{lastMessage}</p>
            <p className="conversationTimestamp">{timeStamp}</p>

        </div>
    )
}

export default ConversationsContainer;