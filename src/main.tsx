import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Always start at the top on load/refresh instead of restoring the old scroll spot.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (!location.hash) window.scrollTo(0, 0);

createRoot(document.getElementById("root")!).render(<App />);
