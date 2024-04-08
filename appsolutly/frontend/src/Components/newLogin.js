import React, { useState } from "react";
import logo from "../assets/images/live-chat.png";
import { Backdrop, Button, CircularProgress, TextField } from "@mui/material";

import { useNavigate } from "react-router-dom";
import Toast from "./alert.js";
import "./newLogin.css";

function NewLogin() {
    const [showLogin, setShowLogin] = useState(false);
    const [data, setData] = useState({ name: "", email: "", password: "" });
    const [loading, setLoading] = useState(false);

    const [logInStatus, setLogInStatus] = React.useState("");
    const [signInStatus, setSignInStatus] = React.useState("");

    const navigate = useNavigate();

    const changeHandler = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

   /* const loginHandler = async (e) => {
        setLoading(true);
        console.log(data);
        try {
            const config = {
                headers: {
                    "Content-type": "application/json",
                },
            };

            const response = await axios.post(
                "http://localhost:5000/user/login/",
                data,
                config
            );
            console.log("Login : ", response);
            setLogInStatus({ msg: "Success", key: Math.random() });
            setLoading(false);
            localStorage.setItem("userData", JSON.stringify(response));
            navigate("/app/home");
        } catch (error) {
            setLogInStatus({
                msg: "Invalid User name or Password",
                key: Math.random(),
            });
        }
        setLoading(false);
    };
*/

    const loginHandler = async (e) => {
        setLoading(true);
        try {
            const config = {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            };

            const response = await fetch("http://localhost:5000/user/login/", config);
            if (!response.ok) {
                throw new Error("Invalid User name or Password");
            }

            const responseData = await response.json();
            console.log("Login : ", responseData);
            setLogInStatus({ msg: "Success", key: Math.random() });
            setLoading(false);
            localStorage.setItem("userData", JSON.stringify(responseData));
            navigate("/app/home");
        } catch (error) {
            setLogInStatus({
                msg: error.message,
                key: Math.random(),
            });
        }
        setLoading(false);
    };

    /*const signUpHandler = async () => {
        setLoading(true);
        try {
            const config = {
                headers: {
                    "Content-type": "application/json",
                },
            };

            const response = await axios.post(
                "http://localhost:5000/user/signup/",
                data,
                config
            );
            console.log(response);
            setSignInStatus({ msg: "Success", key: Math.random() });
            navigate("/app");
            localStorage.setItem("userData", JSON.stringify(response));
            setLoading(false);
        } catch (error) {
            console.log(error);
            if (error.response.status === 405) {
                setLogInStatus({
                    msg: "User with this email ID already Exists",
                    key: Math.random(),
                });
            }
            if (error.response.status === 406) {
                setLogInStatus({
                    msg: "User Name already Taken, Please take another one",
                    key: Math.random(),
                });
            }
            setLoading(false);
        }
    };*/


    const signUpHandler = async () => {
        setLoading(true);
        try {
            const config = {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            };

            const response = await fetch("http://localhost:5000/user/signup/", config);
            if (!response.ok) {
                throw new Error("Failed to sign up");
            }

            const responseData = await response.json();
            console.log(responseData);
            setSignInStatus({ msg: "Success", key: Math.random() });
            navigate("/app");
            localStorage.setItem("userData", JSON.stringify(responseData));
            setLoading(false);
        } catch (error) {
            console.log(error);
            if (error.response.status === 405) {
                setLogInStatus({
                    msg: "User with this email ID already Exists",
                    key: Math.random(),
                });
            }
            if (error.response.status === 406) {
                setLogInStatus({
                    msg: "User Name already Taken, Please take another one",
                    key: Math.random(),
                });
            }
            setLoading(false);
        }
    };

    return (
        <>
            <Backdrop
                sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
                open={loading}
            >
                <CircularProgress color="secondary" />
            </Backdrop>
            <div className="loginContainer">
                <div className="imageContainer">
                    <img src={logo} alt="Logo" className="welcome-logo" />
                </div>
                {showLogin && (
                    <div className="loginBox">
                        <p className="loginText">Login to your Account</p>
                        <TextField
                            onChange={changeHandler}
                            id="outlined-basic"
                            label="Enter User Name"
                            variant="outlined"
                            name="name"
                            onKeyDown={(event) => {
                                if (event.code == "Enter") {
                                    // console.log(event);
                                    loginHandler();
                                }
                            }}
                        />
                        <TextField
                            onChange={changeHandler}
                            id="outlined-password-input"
                            label="Password"
                            type="password"
                            autoComplete="current-password"
                            name="password"
                            onKeyDown={(event) => {
                                if (event.code == "Enter") {
                                    // console.log(event);
                                    loginHandler();
                                }
                            }}
                        />
                        <Button
                            variant="contained"
                            onClick={loginHandler}
                            disabled={loading}
                        >
                            {loading? 'loading...' : 'Login'}
                        </Button>
                        <p>
                            Don't have an Account? {" "}
                            <span
                                className="hyper"
                                onClick={() => {
                                    setShowLogin(false);
                                }}
                            >
                Sign Up
              </span>
                        </p>
                        {logInStatus ? (
                            <Toast key={logInStatus.key} message={logInStatus.msg} />
                        ) : null}
                    </div>
                )}
                {!showLogin && (
                    <div className="loginBox">
                        <p className="loginText">Create your Account</p>
                        <TextField
                            onChange={changeHandler}
                            id="outlined-basic"
                            label="Enter User Name"
                            variant="outlined"
                            name="name"
                            helperText=""
                            onKeyDown={(event) => {
                                if (event.code == "Enter") {
                                    // console.log(event);
                                    signUpHandler();
                                }
                            }}
                        />
                        <TextField
                            onChange={changeHandler}
                            id="outlined-basic"
                            label="Enter Email Address"
                            variant="outlined"
                            name="email"
                            onKeyDown={(event) => {
                                if (event.code == "Enter") {
                                    // console.log(event);
                                    signUpHandler();
                                }
                            }}
                        />
                        <TextField
                            onChange={changeHandler}
                            id="outlined-password-input"
                            label="Password"
                            type="password"
                            autoComplete="current-password"
                            color="secondary"
                            name="password"
                            onKeyDown={(event) => {
                                if (event.code == "Enter") {
                                    // console.log(event);
                                    signUpHandler();
                                }
                            }}
                        />
                        <Button
                            variant="contained"
                            onClick={signUpHandler}
                        >
                            Sign Up
                        </Button>
                        <p>
                            Already have an Account ?
                            <span
                                className="hyper"
                                onClick={() => {
                                    setShowLogin(true);
                                }}
                            >
                Log in
              </span>
                        </p>
                        {signInStatus ? (
                            <Toast key={signInStatus.key} message={signInStatus.msg} />
                        ) : null}
                    </div>
                )}
            </div>
        </>
    );
}

export default NewLogin;