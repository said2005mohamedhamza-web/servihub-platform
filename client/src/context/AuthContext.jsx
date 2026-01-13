import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Set default axios base URL
    axios.defaults.baseURL = import.meta.env.VITE_API_URL || '/api';
    axios.defaults.withCredentials = true;

    const checkUserLoggedIn = async () => {
        try {
            const response = await axios.get('/auth/me');
            if (response.data.success) {
                setUser(response.data.data);
            }
        } catch (err) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        checkUserLoggedIn();
    }, []);

    const login = async (email, password) => {
        try {
            setLoading(true);
            const response = await axios.post('/auth/login', { email, password });
            if (response.data.success) {
                setUser(response.data);
                setError(null);
                return true;
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const register = async (userData) => {
        try {
            setLoading(true);
            const response = await axios.post('/auth/register', userData);
            if (response.data.success) {
                setUser(response.data);
                setError(null);
                return true;
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            await axios.get('/auth/logout');
            setUser(null);
        } catch (err) {
            console.error('Logout failed');
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, error, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
