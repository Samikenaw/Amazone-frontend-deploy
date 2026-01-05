import React, { useEffect, useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { Navigate, useNavigate, useLocation } from "react-router-dom";
import axios from "../../axios";

import { useCart } from "../../utils/CartContext";
import { useAuth } from "../../utils/AuthContext";
import CurrencyFormat from "../../Components/CurrencyFormat/CurrencyFormat";

import { db } from "../../utils/firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

import { CLEAR_CART } from "../../utils/actionTypes";
import styles from "./CheckoutPage.module.css";

function CheckoutPage() {
  const { cart, dispatch } = useCart();
  const { user } = useAuth();

  const stripe = useStripe();
  const elements = useElements();

  const navigate = useNavigate();
  const location = useLocation();

  const [clientSecret, setClientSecret] = useState("");
  const [processing, setProcessing] = useState(false);
  const [cardError, setCardError] = useState("");
  const [delivery, setDelivery] = useState("standard");

  /* ================= AUTH ================= */
  if (!user) {
    return (
      <Navigate
        to="/signin"
        replace
        state={{
          from: location.pathname,
          message: "Please sign in to proceed to checkout",
          isError: true,
        }}
      />
    );
  }

  /* ================= EMPTY CART ================= */
  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  /* ================= TOTAL ================= */
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const finalTotal =
    delivery === "fast" ? totalPrice + 9.99 : totalPrice;

  /* ================= PAYMENT INTENT ================= */
  useEffect(() => {
    axios
      .post(`/payments/create?total=${Math.round(finalTotal * 100)}`)
      .then((res) => setClientSecret(res.data.clientSecret))
      .catch(console.error);
  }, [finalTotal]);

  /* ================= SAVE ORDER (ADMIN + USER) ================= */
  const saveOrderToFirestore = async (paymentIntentId) => {
    const orderData = {
      orderId: paymentIntentId,
      userId: user.uid,
      email: user.email,
      items: cart,
      amount: finalTotal,
      delivery,
      status: "pending", // 👈 ADMIN WILL UPDATE
      created: serverTimestamp(),
    };

    // 🔹 ADMIN COLLECTION
    await setDoc(doc(db, "orders", paymentIntentId), orderData);

    // 🔹 USER ORDERS
    await setDoc(
      doc(db, "users", user.uid, "orders", paymentIntentId),
      orderData
    );
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setCardError("");

    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement),
      },
    });

    if (result.error) {
      setCardError(result.error.message);
      setProcessing(false);
      return;
    }

    await saveOrderToFirestore(result.paymentIntent.id);

    dispatch({ type: CLEAR_CART });
    localStorage.removeItem("cart");

    navigate("/orders", { replace: true });
  };

  /* ================= UI ================= */
  return (
    <div className={styles.checkout}>
      <div className={styles.checkoutContainer}>
        <div className={styles.left}>
          <h2>Checkout</h2>

          <div className={styles.section}>
            <h3>Choose delivery</h3>

            <label>
              <input
                type="radio"
                checked={delivery === "standard"}
                onChange={() => setDelivery("standard")}
              />
              FREE Standard Delivery
            </label>

            <label>
              <input
                type="radio"
                checked={delivery === "fast"}
                onChange={() => setDelivery("fast")}
              />
              Express Delivery ($9.99)
            </label>
          </div>

          <div className={styles.section}>
            <h3>Review items</h3>

            {cart.map((item) => (
              <div key={item.id} className={styles.reviewItem}>
                <img src={item.image} alt={item.title} />
                <div>
                  <p>{item.title}</p>
                  <p>
                    <CurrencyFormat amount={item.price} /> × {item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <form className={styles.section} onSubmit={handleSubmit}>
            <h3>Payment</h3>

            <CardElement
              onChange={(e) =>
                setCardError(e.error ? e.error.message : "")
              }
            />

            {cardError && (
              <p className={styles.cardError}>{cardError}</p>
            )}

            <button
              type="submit"
              className={styles.placeOrderBtn}
              disabled={processing || !stripe}
            >
              {processing ? "Processing..." : "Pay Now"}
            </button>
          </form>
        </div>

        <div className={styles.right}>
          <div className={styles.summary}>
            <h3>Order Summary</h3>
            <p>
              Items: <CurrencyFormat amount={totalPrice} />
            </p>
            <p>Delivery: {delivery === "fast" ? "$9.99" : "FREE"}</p>
            <hr />
            <h4>
              Order Total: <CurrencyFormat amount={finalTotal} />
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
