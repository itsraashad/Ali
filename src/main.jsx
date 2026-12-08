import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ToolsHome from "./ToolsHome.jsx";
import Tools from "./Tools.jsx";
import Conduit from "./Conduit.jsx";

// Simple page routing by address
const path = window.location.pathname.replace(/\/+$/, "") || "/";

let Page = App;
if (path === "/tools") Page = ToolsHome;
else if (path === "/tools/cable-tray") Page = Tools;
else if (path === "/tools/conduit") Page = Conduit;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Page />
  </StrictMode>
);