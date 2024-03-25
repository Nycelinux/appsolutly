import React, {useState} from "react";
import "./mainPart.css";
import SideBar from "./sideBar";
import ChatArea from "./chatArea";
import ConversationsContainer from "./conversationContainer";
import LandingPage from "./LandingPage";
import LoginForm from "../Components/LoginAnSignUp/Login";
import SignUpForm from "../Components/LoginAnSignUp/SignUpForm";
import {Outlet,Navigate} from "react-router-dom";
import {useSelector} from "react-redux";
import {useAuthContext} from "./LoginAnSignUp/useAuthorizationContext";

function MainPart(){
    const [isLoginForm, setIsLoginForm] = useState(true);
    const {user} = useAuthContext();

    const toggleForm = () => {
        setIsLoginForm(!isLoginForm);
    };

    if (user) {
        return <Navigate replace to="/dashboard"/>;
    }

    const lightTheme=useSelector((state)=>state.themeKey);

    return(
        <div className={"mainPart"+ (lightTheme? "" : " dark")}>
            <SideBar/>
            <Outlet/>
            <div className="p-4" style={{marginTop:"20px"}}>
                <div className="">
                    {isLoginForm ? (
                        <LoginForm toggleForm={toggleForm}/>
                    ) : (
                        <SignUpForm toggleForm={toggleForm}/>
                    )}
                </div>
            </div>
        </div>
    )
}

export default MainPart;