import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { InterviewProvider } from "./context/InterviewContext";
import { ThemeProvider } from "./context/ThemeContext";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <InterviewProvider>
        <App />
      </InterviewProvider>
    </ThemeProvider>
  </React.StrictMode>
);
