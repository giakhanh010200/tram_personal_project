import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/reset.css";
import "./styles/tokens.css";
import "./styles/public.css";
import "./styles/motion.css";
import "./i18n";
import App from "./App";
import "./styles/sections.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
