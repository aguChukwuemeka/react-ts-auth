import type {ReactNode} from "react";
import {useAuthContext} from "./hooks/useAuthContext.tsx";

export default function RequiredPermission({permission, children}: {permission: string | string[], children: ReactNode}) {
    const {hasPermission} = useAuthContext();
    if(!hasPermission(permission)) return null;
    return (
        <div>{children}</div>
    )
}
