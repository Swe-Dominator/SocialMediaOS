import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('smos_token');
        if (token) {
            api.me().then(setUser).catch(() => localStorage.removeItem('smos_token')).finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    const login = async (email, password) => {
        const { user, token } = await api.login({ email, password });
        localStorage.setItem('smos_token', token);
        setUser(user);
        return user;
    };

    const register = async (email, password, name) => {
        const { user, token } = await api.register({ email, password, name });
        localStorage.setItem('smos_token', token);
        setUser(user);
        return user;
    };

    const logout = () => {
        localStorage.removeItem('smos_token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
