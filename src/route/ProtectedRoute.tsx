import {useAuthContext} from "../auth/hooks/useAuthContext.tsx";
import {Navigate} from "react-router-dom";

interface Props {
    children: React.ReactNode,
    roles?: string[]
}

export const ProtectedRoute = ({children, roles}: Props) => {
    const {user, hasRole} = useAuthContext();

    if (!user) return <Navigate to="/login" replace />

    if (roles && !hasRole(roles)) return <Navigate to="unauthorized" replace />

    return children;
}