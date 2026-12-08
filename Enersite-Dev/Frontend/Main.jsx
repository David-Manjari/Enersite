import { StrictMode } from "react";
import {createRoot} from "react-dom/client";
import {BrowserRouter} from "react-router-dom";
import {SiteProvider} from "./src/context/SiteContext";
import App from "./App.jsx";

const root = document.getElementById("root");

if (!root) {
  throw new Error('Missing root element in index.html');
}

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <SiteProvider>
        <App />
      </SiteProvider>
    </BrowserRouter>
  </StrictMode>
);