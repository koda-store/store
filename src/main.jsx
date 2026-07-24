import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import App from "./App";
import ThemesProvide from "./context/ThemeContext";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const theme = localStorage.getItem("themes") || "light";
document.body.className = theme;

createRoot(document.getElementById("root")).render(
  <ThemesProvide>
    <App />
  </ThemesProvide>
);