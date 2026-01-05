const functions = require("firebase-functions");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

const app = express();

// middleware
app.use(cors({ origin: true }));
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.status(200).send("Amazon backend running locally");
});

// payment route
app.post("/payments/create", async (req, res) => {
  try {
    const total = Number(req.query.total);

    if (!total || total <= 0) {
      return res.status(400).json({ message: "Invalid total" });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: total,
      currency: "usd",
    });

    res.status(201).json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error("Stripe error:", error);
    res.status(500).json({ error: error.message });
  }
});

exports.api = functions.https.onRequest(app);
 functions.setGlobalOptions({maxInstances: 10});