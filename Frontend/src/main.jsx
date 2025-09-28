import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { StudentDataProvider } from "./context/StudentDataProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <StudentDataProvider>
      <App />
    </StudentDataProvider>
  </StrictMode>
);
