import {useAuthContext} from "../auth/hooks/useAuthContext.tsx";
import {Navigate} from "react-router-dom";

export const ProtectedRoute = ({children}: { children: React.ReactNode }) => {
    const {user} = useAuthContext();
    console.log('user: ', user)

    if (!user) return <Navigate to="/login" replace/>

    return children;
}