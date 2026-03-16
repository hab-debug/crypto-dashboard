import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/global.css";

import { ThemeProvider } from "./context/ThemeContext";
import { WatchlistProvider } from "./context/WatchlistContext";
import { PortfolioProvider } from "./context/PortfolioContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
<React.StrictMode>

<ThemeProvider>

<WatchlistProvider>

<PortfolioProvider>

<App />

</PortfolioProvider>

</WatchlistProvider>

</ThemeProvider>

</React.StrictMode>
);