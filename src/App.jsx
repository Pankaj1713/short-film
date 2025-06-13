import { ThemeProvider } from "@material-tailwind/react";
import React from "react";
import Router from "./router";

function App() {
  return (
    <ThemeProvider>
      <Router />
    </ThemeProvider>
  );
}

export default App;
