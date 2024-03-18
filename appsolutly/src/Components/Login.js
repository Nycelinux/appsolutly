import React from "react";
import logo from "../assets/images/live-chat.png";
import {TextField, Button} from "@mui/material";
import "./Login.css";

function Login(){
    return(
        <div className="LoginContainer">
            <div className="LoginImageContainer">
                <img src={logo} alt="not found"/>
            </div>
            <div className="LoginBox">
                <p>Login into your Acc</p>
                <TextField id="outlined-basic" label="Enter username" variant="outlined" />
                <TextField
                    id="outlined-password-input"
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                />
                <Button variant="contained">Login</Button>
            </div>
        </div>
    )
}

export default Login;