import {authorizationContext} from "../../kontext/authorizationContext";
import {useContext} from "react"

export const useAuthContext = () => {
    const context = useContext(authorizationContext)

    if (!context) {
        throw Error('useAuthContext must be used inside an AuthContextProvider')
    }

    return context
}