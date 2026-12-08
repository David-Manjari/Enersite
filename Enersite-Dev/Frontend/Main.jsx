import { StrictMode } from "react";
import createRoot from "react-dom/client";
import browserRouter from "react-router-dom";
import siteProvider from "./context/SiteContext";
import App from "appp.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <browserRouter>
        <SiteProvider>
            <App />
        </SiteProvider>
    </browserRouter>
</StrictMode>
);