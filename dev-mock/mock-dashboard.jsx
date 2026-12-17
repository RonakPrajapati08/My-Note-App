// DEV-ONLY: runs the real Dashboard against fake in-memory data. Never part of the app build.
// Start:  npm run dev:mock   then open  /My-Note-App/dev-mock/mock-dashboard.html
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../src/index.css";
import Dashboard from "../src/Components/Dashboard/Dashboard";
import AppToaster from "../src/Components/UI/AppToaster";

const user = { uid: "test-user", email: "test.user@example.com", displayName: null };
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Dashboard user={user} />
    <AppToaster />
  </StrictMode>,
);
