import React from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { StoreProvider } from "./lib/store";
import App from "./App";
import "./styles.css";
import { applyMode, getMode } from "./lib/theme";
applyMode(getMode());
matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => getMode() === "system" && applyMode("system"));
createRoot(document.getElementById("root")!).render(
  <React.StrictMode><StoreProvider><HashRouter><App /></HashRouter></StoreProvider></React.StrictMode>
);
