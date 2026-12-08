import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Tools from "./Tools.jsx";

// alirashad.com/tools → engineering tools, everything else → portfolio
const isTools = window.location.pathname.replace(/\/+$/, "").startsWith("/tools");

createRoot(document.getElementById("root")).render(
  <StrictMode>{isTools ? <Tools /> : <App />}</StrictMode>
);