import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { LOGO_SRC } from "./brand.js";
import "./styles.css";

const favicon = document.createElement("link");
favicon.rel = "icon";
favicon.type = "image/png";
favicon.href = LOGO_SRC;
document.head.appendChild(favicon);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
