import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { registerSW } from "virtual:pwa-register";
import { BrowserRouter } from "react-router-dom"; // ✅ ADD THIS
import App from "./App.jsx";
import AppToaster from "./Components/UI/AppToaster.jsx";

registerSW({ immediate: true });

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename="/My-Note-App/">
      <App />
      <AppToaster />
    </BrowserRouter>
  </StrictMode>,
);
