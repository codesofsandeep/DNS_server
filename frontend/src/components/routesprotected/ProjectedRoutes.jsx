// components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { getAuthToken } from "../utils/authUtils";

const ProtectedRoute = ({ children }) => {
    const token = getAuthToken();
    return token ? children : <Navigate to="/signin" />;
};

export default ProtectedRoute;
