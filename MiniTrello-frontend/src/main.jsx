import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MantineProvider, createTheme } from "@mantine/core";
import "@mantine/core/styles.css";
import App from "./App.jsx";

const theme = createTheme({
  fontFamily: "'Schibsted Grotesk', system-ui, sans-serif",
  headings: {
    fontFamily: "'Schibsted Grotesk', system-ui, sans-serif",
    fontWeight: "800",
  },
  fontSizes: { xs: "12px", sm: "14px", md: "16px", lg: "22px", xl: "40px" },
  black: "#1B2230",
  defaultRadius: "md",
  primaryColor: "cobalt",
  colors: {
    cobalt: [
      "#eef2ff",
      "#dbe3fd",
      "#b4c4f6",
      "#8aa2f0",
      "#6785ea",
      "#4f72e7",
      "#2F55D4",
      "#2747b8",
      "#1f3b9c",
      "#172e7d",
    ],
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MantineProvider theme={theme}>
      <App />
    </MantineProvider>
  </StrictMode>,
);
