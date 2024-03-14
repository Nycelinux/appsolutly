import React from "react";


function ConversationsContainer(props){
    return(
        <div className="conversationContainer">
            <p className="conversationIcon">{props.name[0]}</p>
            <p className="conversationTitle">{props.name}</p>
            <p className="conversationLastMessage">{props.lastMessage}</p>
            <p className="conversationTimestamp">{props.timestamp}</p>
        </div>
    )
}

export default ConversationsContainer;