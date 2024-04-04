import React, {useEffect, useState} from "react";
import "./CreateGroups.css";
import addGroup from "../assets/images/groupAdd.png";
import {useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import axios from "axios";
//import BaseUri from "../envHelper";
import {Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle} from "@mui/material";
import Button from "@mui/material/Button";
import {useAuthContext} from "./LoginAnSignUp/useAuthorizationContext";

function CreateGroups(){
    const lightTheme=useSelector((state)=>state.themeKey);
    const {user} =useAuthContext();
    //const userData = JSON.parse(localStorage.getItem("userData"));
    const navigate = useNavigate();

    if (!user) {
        console.log("User not Authenticated");
        navigate("/");
    }

    const [groupName, setGroupName] = useState("");
    const [open, setOpen] = React.useState(false);
    const [groupCreated,setGroupCreated]=useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    console.log("User Data from CreateGroups : ", user);

    /*const createGroup = () => {
        const config = {
            headers: {
                Authorization: `Bearer ${user.token}`,
            },
        };

        axios.post(
            `${BaseUri()}/chat/createGroup`,
            {
                name: groupName,
                users: '["647d94aea97e40a17278c7e5","647d999e4c3dd7ca9a2e6543"]',
            },
            config
        );
        navigate("/app/groups");
    };*/

            const fetchCreateGroups = async () => {
                try {
                    const userData = user.data;
                    const response = await fetch(`http://localhost:5000/chat/createGroup`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${userData.token}`,
                        },
                        body: JSON.stringify({
                            name: groupName,
                            users: '["647d94aea97e40a17278c7e5","647d999e4c3dd7ca9a2e6543"]',
                        })
                    });
                    if (!response.ok) {
                        throw new Error(`HTTP error, status: ${response.status}`);
                    }
                    const createGroup = await response.json();
                    console.log("Group created: ", createGroup);
                    setGroupCreated(true);
                } catch (error) {
                    console.error("Can't post message due to error: ", error);
                }
            };

            const handleCreateGroup=()=>{
            fetchCreateGroups();
            };

            if (groupCreated) {
                navigate("/app/groups")
            }




    return(
        <>
            <div>
                <Dialog
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="alert-dialog-title"
                    aria-describedby="alert-dialog-description"
                >
                    <DialogTitle id="alert-dialog-title">
                        {"Do you want to create a Group Named " + groupName}
                    </DialogTitle>
                    <DialogContent>
                        <DialogContentText id="alert-dialog-description">
                            Create a group in which you are the admin and
                            others will be able to join.
                        </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={handleClose}>Disagree</Button>
                        <Button onClick={handleCreateGroup} autoFocus> Agree </Button>
                    </DialogActions>
                </Dialog>
            </div>


            <div className={"createGroupsContainer"+ (lightTheme? "" : " dark")}>
                <input placeholder=" Give your Group an awesome Name" className="createGroupInput" onChange={(e) => {
                    setGroupName(e.target.value);
                }}/>
                <button className="addGroupButton" onClick={() => {
                    handleClickOpen();
                }}>
                    <img src={addGroup} alt=" "/>
                </button>
            </div>
        </>
    );
}

export default CreateGroups;