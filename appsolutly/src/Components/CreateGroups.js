import React from "react";
import "./CreateGroups.css";
import addGroup from "../assets/images/groupAdd.png";

function CreateGroups(){
    return(
        <div className="createGroupsContainer">
            <input placeholder=" Give your Group an awesome Name" className="createGroupInput"/>
            <div className="addGroupButton">
                <a href="#"><img src={addGroup} alt=" "/></a>
            </div>
        </div>
    )
}

export default CreateGroups;