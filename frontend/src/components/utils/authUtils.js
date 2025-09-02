// utils/authUtils.js

export const saveAuthData = (token, user) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
};

export const getAuthToken = () => localStorage.getItem("token");

export const getUser = () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
};

export const clearAuthData = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
};


export const getUserId = () => localStorage.getItem("userId");
