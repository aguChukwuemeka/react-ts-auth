import React, { useState } from "react";
import {useNavigate} from "react-router-dom";
import {useAuthContext} from "../auth/hooks/useAuthContext.tsx";

interface PasswordErrors {
    minLength: boolean;
    hasUpperCase: boolean;
    hasLowerCase: boolean;
    hasDigit: boolean;
    hasSpecialChar: boolean;
}

export default function Login(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [passwordErrors, setPasswordErrors] = useState<PasswordErrors | null>(null);
    const navigate = useNavigate();
    const {login} = useAuthContext();

    const validatePassword = (value: string) => {
        const errors: PasswordErrors = {
            minLength: value.length >= 8,
            hasUpperCase: /[A-Z]/.test(value),
            hasLowerCase: /[a-z]/.test(value),
            hasDigit: /\d/.test(value),
            hasSpecialChar: /[!@#$%^&*]/.test(value),
        };
        setPasswordErrors(errors);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await login(username, password);
            navigate("/dashboard")
        } catch (err) {
            console.error('failed login', err);
        }
    };

    return (
        <div className="h-screen w-full flex items-center justify-center">
            <div className="rounded-lg shadow">
                <h2 className="text-2xl font-semibold text-center">Log in</h2>
                <p className="text-center mb-6">
                    Enter the accurate details below to proceed.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label htmlFor="sapid" className="block text-gray-700 font-medium">
                            User Name
                        </label>
                        <input
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your sapid"
                            className="w-full border rounded px-3 py-2 mt-1 focus:ring focus:ring-blue-300"
                        />
                    </div>

                    {/* PASSWORD */}
                    <div>
                        <label htmlFor="password" className="block text-gray-700 font-medium">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    validatePassword(e.target.value);
                                }}
                                placeholder="Enter your password"
                                className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:ring focus:ring-blue-300"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
                            >
                                {showPassword ? "👁" : "🙈"}
                            </button>
                        </div>
                    </div>

                    {/* Password error messages */}
                    {password && passwordErrors && (
                        <div className="text-red-500 text-sm space-y-1">
                            {!passwordErrors.minLength && <p>Password must be at least 8 characters long.</p>}
                            {!passwordErrors.hasUpperCase && <p>Password must contain at least one uppercase letter.</p>}
                            {!passwordErrors.hasLowerCase && <p>Password must contain at least one lowercase letter.</p>}
                            {!passwordErrors.hasDigit && <p>Password must include at least one number.</p>}
                            {!passwordErrors.hasSpecialChar && (
                                <p>Password must include at least one special character (e.g. !@#$%^&*).</p>
                            )}
                        </div>
                    )}

                    {/* SUBMIT BUTTON */}
                    <button type="submit"
                            disabled={Boolean(!username || !password || (passwordErrors && Object.values(passwordErrors).includes(false)))}
                            className="w-full bg-blue-600 hover:cursor-pointer hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 rounded"
                    >
                        LOG IN
                    </button>
                </form>
            </div>
        </div>
    );
};
