import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/lexend";
import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/auth.css";
import App from "./App";
import { StartupSplash } from "./components/StartupSplash";
import { AppErrorBoundary } from "./components/AppErrorBoundary";
import { AppUpdatePrompt } from "./components/AppUpdatePrompt";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppErrorBoundary>
      <StartupSplash>
        <App />
        <AppUpdatePrompt />
      </StartupSplash>
    </AppErrorBoundary>
  </StrictMode>,
);
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js", { updateViaCache: "none" })
      .then((registration) => {
        const announceUpdate = () => {
          if (!registration.waiting || !navigator.serviceWorker.controller)
            return;
          window.dispatchEvent(
            new CustomEvent("skillup:update-available", {
              detail: { registration },
            }),
          );
        };
        announceUpdate();
        registration.addEventListener("updatefound", () => {
          const installing = registration.installing;
          installing?.addEventListener("statechange", () => {
            if (installing.state === "installed") announceUpdate();
          });
        });
        const checkForUpdate = () => void registration.update().catch(() => {});
        checkForUpdate();
        window.setInterval(checkForUpdate, 30 * 60 * 1000);
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") checkForUpdate();
        });
      })
      .catch(() => {
        // Download actions still surface their own errors; do not claim an offline shell.
        window.dispatchEvent(new Event("skillup:offline-unavailable"));
      });
  });
}
