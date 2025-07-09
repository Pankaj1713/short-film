import { ThemeProvider } from "@material-tailwind/react";
import React from "react";
import Router from "./router";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function App() {
  return (
    <ThemeProvider>
      <Elements stripe={stripePromise}>
        <Router />
      </Elements>
    </ThemeProvider>
  );
}

export default App;
