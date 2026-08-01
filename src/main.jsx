import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import AOS from "aos";
import "aos/dist/aos.css";

import "./styles/global.css";
import App from "./App";

function Root() {
  useEffect(() => {
    AOS.init({
  duration: 1000,
  easing: "ease-out-cubic",
  once: true,
  offset: 120,
  mirror: false,
  anchorPlacement: "top-bottom",
});
  }, []);

  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
