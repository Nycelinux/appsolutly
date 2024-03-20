import React from "react";
import "./CreateGroups.css";
import addGroup from "../assets/images/groupAdd.png";
import {useSelector} from "react-redux";

function CreateGroups(){
    const lightTheme=useSelector((state)=>state.themeKey);
    return(
        <div className={"createGroupsContainer"+ (lightTheme? "" : " dark")}>
            <input placeholder=" Give your Group an awesome Name" className="createGroupInput"/>
            <div className="addGroupButton">
                <a href="#"><img src={addGroup} alt=" "/></a>
            </div>
        </div>
    )
}

export default CreateGroups;