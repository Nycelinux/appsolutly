import {useState} from "react";
import {useAuthContext} from "./useAuthorizationContext";
//import BaseUri from "../../envHelper";
export const useRegistration = () => {
    const [success, setSuccess] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const {dispatch} = useAuthContext();

    const registration = async (name, email, password) => {
        setIsLoading(true);
        setError(null);

        const response = await fetch(`http://localhost:5000/user/signup`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({name, email, password}),
        });
        const json = await response.json();

        //console.log(BaseUri());

        if (response.ok) {
            localStorage.setItem("user", JSON.stringify(json));
            dispatch({type: "LOGIN", payload: response});
            setIsLoading(false);
            setSuccess("Registration successful");
        } else {
            setIsLoading(false);
            setError(json.error);
            setSuccess(null);
        }
    };

    return {registration, isLoading, error, success};
};
