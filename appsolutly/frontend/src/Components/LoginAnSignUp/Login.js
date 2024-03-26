import React from 'react';
import logo from "../../assets/images/live-chat.png";
import TextField from "@mui/material/TextField";
import "./Login.css";
import  Button from '@mui/material/Button';
import {useSelector} from "react-redux";
import {useState} from "react";
import {useLogin} from "./useLogin";
import Success from "./Success";
import Error from "./Error";



function Login({toggleForm}){
    const lightTheme=useSelector((state)=>state.themeKey);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {login, success,error, isLoading} = useLogin();
    const handleSubmit = async (event) => {
        event.preventDefault();
        await login(email, password);
    };
    return(
        <div>
            <form onSubmit={handleSubmit}>
                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Email</span>
                    </label>
                    <input
                        type="text"
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                        placeholder="Email"
                        className="input border border-gray-300 rounded p-2 mb-2"
                        style={{marginLeft:" 39px"}}
                    />
                </div>
                <div className="form-control" style={{marginTop:" 5px"}} >
                    <label className="label">
                        <span className="label-text">Password</span>
                    </label>
                    <input
                        type="password"
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                        placeholder="Password"
                        className="input border border-gray-300 rounded p-2 mb-2"
                        style={{marginLeft:" 10px"}}
                    />
                </div>
                <div className="form-control mt-6" style={{marginTop:"30px", backgroundColor: "#006262",
                    color: '#ffffff', padding: "5px",
                    border: "none", transition: "background-color 0.3s ease",borderRadius:" 5px"}}>
                    <button className="btn btn-primary rounded-b" style={{ backgroundColor: "transparent",
                        color: '#ffffff', border:"none"}} disabled={isLoading}>
                        {isLoading ? (
                            <span className="loading loading-spinner loading-sm"></span>
                        ) : (
                            "Login"
                        )}
                    </button>
                </div>
                <p className="mt-4 text-center">
                    Noch kein Account?{" "}
                    <button className="link link-hover rounded-none" onClick={toggleForm} style={{ marginLeft: '10px',marginTop:"40px", backgroundColor: "#006262",
                        color: '#ffffff', padding: "5px",
                        border: "none", transition: "background-color 0.3s ease"}} >
                        Registrieren
                    </button>
                </p>
            </form>
            {error && <Error message={error}/>}
            {success && <Success message="You have successfully logged in!"/>}
        </div>
    )
}

export default Login;