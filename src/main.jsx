import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("pk_test_51ShRek8NQiRdq5gtNcUmMUqbAxajeFqQAES6oRXTCeOf0MVGMdNaVo8k1M665ac9Y8GH2f8SDE4IfuHMTCqxPsVo00F58dBQ9n");

ReactDOM.createRoot(document.getElementById("root")).render(
  <Elements stripe={stripePromise}>
    <App />
  </Elements>
);
