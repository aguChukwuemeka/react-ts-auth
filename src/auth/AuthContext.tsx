import React, {createContext, useState} from 'react';


interface User {
    id: string,
    email: string,
    roles: string[],
    permissions: string[]
    // [key: string]: string
}

interface AuthContextType {
    user: User | null,
    login: (email: string, password: string) => Promise<void>,
    logout: () => void,
    hasRole: (role: string | string[]) => boolean,
    hasPermission: (perm: string | string[]) => boolean
}

const AuthContext = createContext<AuthContextType | null>(null);

function AuthProvider({ children }: { children :React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    const login: AuthContextType["login"] = async (email: string, password: string): Promise<void> => {
        const res = await fetch("", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
        console.log('res: ', res);
        const data = await res.json();
        // const data = {
        //     user: {
        //         id: "tef3432q112w2",
        //         email: "agusmart@gmail.com",
        //         password: "Test1234"
        //     }
        // }

        setUser(data.user);
    }

    const logout: AuthContextType["logout"] = (): void => {
        setUser(null);
    }

    const hasRole = (roles: string | string[]) => {
        if(!roles) return false;
        const r = Array.isArray(roles) ? roles : [roles];
        return r.some(role => user?.roles.includes(role))
    }

    const hasPermission = (perms: string | string[]) => {
        if(!perms) return false;
        const p = Array.isArray(perms) ? perms : [perms];
        return p.some(perm => user?.permissions.includes(perm))
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, hasRole, hasPermission }}>
            {children}
        </AuthContext.Provider>
    )
}


export {AuthContext, AuthProvider};