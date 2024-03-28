import React, {useState} from "react";
import logo from "../assets/images/live-chat.png";
import "./LandingPage.css";
import {useSelector} from "react-redux";
import LoginForm from "./LoginAnSignUp/Login";
import SignUpForm from "./LoginAnSignUp/SignUpForm";
import {useAuthContext} from "./LoginAnSignUp/useAuthorizationContext";
import {Navigate, useNavigate} from "react-router-dom";

function LandingPage(){
    const lightTheme=useSelector((state)=>state.themeKey);

    const [isLoginForm, setIsLoginForm] = useState(true);
    const {user} = useAuthContext();
    const navigate=useNavigate();

    const toggleForm = () => {
        setIsLoginForm(!isLoginForm);
    };

    if (user) {
        return <Navigate replace to="/app"/>;
    }
    else if(!user){
        navigate("/");
    }

    return(
        <div className={"LandingPageContainer"+ (lightTheme? "" : " dark")}>
            Welcome
            <div>
                <img className="logo" src={logo} alt="logo"/>
            </div>
            <div className="p-4" style={{marginTop:"20px", marginBottom:"20px"}}>
                <div className="">
                    {isLoginForm ? (
                        <LoginForm toggleForm={toggleForm}/>
                    ) : (
                        <SignUpForm toggleForm={toggleForm}/>
                    )}
                </div>
            </div>
            <p>Communicate <em>appsolutly</em> with friends- view and Text directly to People in the chat Rooms</p>


        </div>
    )
}

export default LandingPage;