import { Toaster } from "react-hot-toast";

// One themed toaster for the whole app (login, signup and dashboard).
// Colours come from CSS variables, so it follows light/dark automatically.
export default function AppToaster() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          borderRadius: "var(--radius-control)",
          padding: "10px 14px",
          background: "rgb(var(--surface))",
          color: "rgb(var(--text))",
          border: "1px solid rgb(var(--border))",
          boxShadow: "var(--shadow-pop)",
          fontSize: "14px",
          fontWeight: 500,
          maxWidth: "380px",
        },
        success: { iconTheme: { primary: "rgb(var(--success))", secondary: "rgb(var(--surface))" } },
        // Errors stay longer so they can be read.
        error: { duration: 6000, iconTheme: { primary: "rgb(var(--danger-solid))", secondary: "rgb(var(--surface))" } },
      }}
    />
  );
}
