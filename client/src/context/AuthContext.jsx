import { useState } from "react";
import { AuthContext } from "./authContextValue";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(
        localStorage.getItem("userId") || null
    );

    const loginUser = (data) => {
        localStorage.setItem("token", data.token);
        localStorage.setItem("userId", data.userId);
        setUser(data.userId);
    };

    const logoutUser = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loginUser, logoutUser }}>
            {children}
        </AuthContext.Provider>
    );
};
