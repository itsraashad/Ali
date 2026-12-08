import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ToolsHome from "./ToolsHome.jsx";
import Tools from "./Tools.jsx";
import Conduit from "./Conduit.jsx";
import { CableSizeTool, EarthingTool, RcdTool, PowerFactorTool, LoadScheduleTool, SupportsTool, TrunkingTool } from "./ElectricalTools.jsx";
import { CctvStorageTool, PoeBudgetTool, UpsTool } from "./ElvTools.jsx";

// Page routing by address
const ROUTES = {
  "/tools": ToolsHome,
  "/tools/cable-tray": Tools,
  "/tools/conduit": Conduit,
  "/tools/cable-size": CableSizeTool,
  "/tools/earthing": EarthingTool,
  "/tools/rcd": RcdTool,
  "/tools/power-factor": PowerFactorTool,
  "/tools/load-schedule": LoadScheduleTool,
  "/tools/supports": SupportsTool,
  "/tools/trunking": TrunkingTool,
  "/tools/cctv-storage": CctvStorageTool,
  "/tools/poe": PoeBudgetTool,
  "/tools/ups": UpsTool,
};

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const Page = ROUTES[path] || App;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Page />
  </StrictMode>
);