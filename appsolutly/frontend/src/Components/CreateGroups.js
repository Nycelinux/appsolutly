import React, {useState} from "react";
import "./CreateGroups.css";
import addGroup from "../assets/images/groupAdd.png";
import {useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import axios from "axios";
import BaseUri from "../envHelper";
import {Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle} from "@mui/material";
import Button from "@mui/material/Button";

function CreateGroups(){
    const lightTheme=useSelector((state)=>state.themeKey);

    const userData = JSON.parse(localStorage.getItem("userData"));
    const navigate = useNavigate();
    if (!userData) {
        console.log("User not Authenticated");
        navigate("/");
    }
    const user = userData.data;
    const [groupName, setGroupName] = useState("");
    const [open, setOpen] = React.useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    console.log("User Data from CreateGroups : ", userData);

    const createGroup = () => {
        const config = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${user.token}`,
            },
            body: JSON.stringify({
                name: groupName,
                users: '["647d94aea97e40a17278c7e5","647d999e4c3dd7ca9a2e6543"]',
            }),
        };

        fetch("http://localhost:5000/chat/createGroup", config)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network not working...');
                }
                return response.json();
            })
            .then(data => {
                console.log(data);
                navigate("/app/groups");
            })
            .catch(error => {
                console.error('an error occured: ', error);
            });

    };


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
                        <Button
                            onClick={() => {
                                createGroup();
                                handleClose();
                            }}
                            autoFocus
                        >Agree
                        </Button>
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