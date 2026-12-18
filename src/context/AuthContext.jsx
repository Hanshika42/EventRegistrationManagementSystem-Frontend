import { useState } from "react";
import { AuthContext } from "./AuthContextStore";
import api from "../api/axios";

export function AuthProvider({ children }) {
    const [token, setToken] = useState(() => localStorage.getItem("ers_token"));
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("ers_user")) || null;
        } catch {
            return null;
        }
    });

    const saveSession = (data) => {
        const sessionUser = {
            userId: data.userId,
            name: data.name,
            email: data.email,
            role: data.role
        };

        localStorage.setItem("ers_token", data.token);
        localStorage.setItem("ers_user", JSON.stringify(sessionUser));
        setToken(data.token);
        setUser(sessionUser);
    };

    const login = async (credentials) => {
        const response = await api.post("/api/auth/login", credentials);
        saveSession(response.data);
        return response.data;
    };

    const signup = async (details) => {
        const response = await api.post("/api/auth/signup", details);
        saveSession(response.data);
        return response.data;
    };

    const logout = () => {
        localStorage.removeItem("ers_token");
        localStorage.removeItem("ers_user");
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{
            token,
            user,
            login,
            signup,
            logout,
            isAuthenticated: Boolean(token && user),
            isOrganizer: user?.role === "ORGANIZER"
        }}>
            {children}
        </AuthContext.Provider>
    );
}
