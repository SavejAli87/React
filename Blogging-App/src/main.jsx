import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Chat from "../../RealChat-App/src/component/Chat.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    
    <App />
  </StrictMode>
);

