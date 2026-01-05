import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./OrdersPage.module.css";
import { useAuth } from "../../utils/AuthContext";
import { db } from "../../utils/firebase";

import {
  collection,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

import CurrencyFormat from "../../Components/CurrencyFormat/CurrencyFormat";

function OrdersPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH ORDERS ================= */
  useEffect(() => {
    if (!user) {
      setOrders([]);
      setLoading(false);
      return;
    }

    const ordersRef = collection(db, "users", user.uid, "orders");
    const q = query(ordersRef, orderBy("created", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setOrders(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  /* ================= NOT SIGNED IN ================= */
  if (!user) {
    return (
      <div className={styles.orders}>
        <h1>Your Orders</h1>
        <hr />

        <p className={styles.errorText}>
          Please sign in to view your orders.
        </p>
      </div>
    );
  }

  /* ================= UI ================= */
  return (
    <div className={styles.orders}>
      {/* ===== HEADER ===== */}
      <h1>Your Orders</h1>

      <p className={styles.email}>
        Signed in as <strong>{user.email}</strong>
      </p>

      <hr />

      {/* ===== CONTENT ===== */}
      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        /* ===== EMPTY STATE (LIKE CART EMPTY) ===== */
        <div className={styles.emptyState}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
            alt="No orders"
            className={styles.emptyImage}
          />

          <h2>No orders yet</h2>
          <p>You haven’t placed any orders.</p>

          <button
            className={styles.shopBtn}
            onClick={() => navigate("/")}
          >
            Start shopping
          </button>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.id} className={styles.order}>
            {/* ORDER HEADER */}
            <div className={styles.orderHeader}>
              <span>
                <strong>Order ID:</strong> {order.id}
              </span>
              <span>
                <strong>Total:</strong>{" "}
                <CurrencyFormat amount={order.amount} />
              </span>
            </div>

            <hr />

            {/* ORDER DATE */}
            <p className={styles.date}>
              Ordered on{" "}
              {order.created?.toDate().toLocaleString()}
            </p>

            {/* ITEMS */}
            <div className={styles.items}>
              {order.items.map((item, index) => (
                <div key={index} className={styles.item}>
                  <img src={item.image} alt={item.title} />
                  <div>
                    <p className={styles.title}>{item.title}</p>
                    <p>
                      <CurrencyFormat amount={item.price} /> ×{" "}
                      {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default OrdersPage;
