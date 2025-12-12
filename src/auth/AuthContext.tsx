import React, {createContext, useState} from 'react';


interface User {
    id: string,
    email: string,
    // [key: string]: string
}

interface AuthContextType {
    user: User | null,
    login: (email: string, password: string) => Promise<void>,
    logout: () => void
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

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}


export {AuthContext, AuthProvider};