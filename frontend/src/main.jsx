// src/main.jsx (or index.jsx)
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux";
import store from "./store/store";
import SocketManager from "./components/socketManager/SocketManager";
import "./index.css";

  createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <Provider store={store}>
        <SocketManager />
        <App />
      </Provider>
    </React.StrictMode>
);
