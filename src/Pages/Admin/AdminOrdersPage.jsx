import React, { useEffect, useState } from "react";
import { collection, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { db } from "../../utils/firebase";
import CurrencyFormat from "../../Components/CurrencyFormat/CurrencyFormat";
import styles from "./AdminOrdersPage.module.css";

function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "orders"), (snap) => {
      const data = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setOrders(data);
    });

    return unsub;
  }, []);

  const updateStatus = async (id, status) => {
    await updateDoc(doc(db, "orders", id), { status });
  };

  return (
    <div className={styles.admin}>
      <h1>Admin Orders</h1>

      {orders.map(order => (
        <div key={order.id} className={styles.card}>
          <div className={styles.header}>
            <span>{order.email}</span>
            <span><CurrencyFormat amount={order.amount} /></span>
          </div>

          <p>Status: <strong>{order.status}</strong></p>

          <div className={styles.actions}>
            <button
              onClick={() => updateStatus(order.id, "approved")}
              className={styles.approve}
            >
              Approve
            </button>

            <button
              onClick={() => updateStatus(order.id, "cancelled")}
              className={styles.cancel}
            >
              Cancel
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AdminOrdersPage;
