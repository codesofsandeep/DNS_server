import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./components/dashboard/home/Home";
import Signup from "./components/pages/Auth/SignUp";
import SignIn from "./components/pages/Auth/SignIn";
import Analytics from "./components/analytics/Analytics";
import Query_Logs from "./components/query_logs/QueryLogs";
import Settings from "./components/settings/Settings";
import "./scrollbar.css";
import SocketManager from "./components/socketManager/SocketManager.jsx";

const PrivateRoute = ({ children }) => {
  const isAuth = localStorage.getItem("token");
  return isAuth ? children : <Navigate to="/signin" />;
};

function App() {
  return (
    <>
      {/* 🔌 Keeps Redux in sync with server via socket */}
      <SocketManager />

      <Router>
        <ToastContainer position="top-center" />
        <Routes>
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/analytics"
            element={
              <PrivateRoute>
                <Analytics />
              </PrivateRoute>
            }
          />
          <Route
            path="/querylogs"
            element={
              <PrivateRoute>
                <Query_Logs />
              </PrivateRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <PrivateRoute>
                <Settings />
              </PrivateRoute>
            }
          />
        </Routes>
      </Router>
    </>
  );
}

export default App;
