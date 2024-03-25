import React from 'react';
import logo from "../../assets/images/live-chat.png";
import TextField from "@mui/material/TextField";
import "./Login.css";
import  Button from '@mui/material/Button';
import {useSelector} from "react-redux";



function Login(){
    const lightTheme=useSelector((state)=>state.themeKey);
    return(
        <div className="LoginContainer">
            <div className="LoginImageContainer">
                <img src={logo} alt="not found"/>
            </div>
            <div className={"LoginBox"+ (lightTheme? "" : " dark")}>
                <p>Login into your Acc</p>
                <TextField
                    id="outlined-basic"
                    label="Enter username"
                    variant="outlined" />
                <TextField
                    id="outlined-password-input"
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                />
                <Button variant="outlined">Login</Button>
            </div>
        </div>
    )
}

export default Login;