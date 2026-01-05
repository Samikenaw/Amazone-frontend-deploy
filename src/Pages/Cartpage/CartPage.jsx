import React from "react";
import { useCart } from "../../utils/CartContext";
import { useNavigate } from "react-router-dom";
import CurrencyFormat from "../../Components/CurrencyFormat/CurrencyFormat";
import styles from "./CartPage.module.css";

function CartPage() {
  const { cart, dispatch } = useCart();
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    navigate("/checkout");
  };

  // If cart is empty, show a friendly message
  if (cart.length === 0) {
  return (
    <div className={styles.cart}>
      <div className={styles.emptyCart}>
        <img
          src="https://m.media-amazon.com/images/G/01/cart/empty-cart._CB405947416_.png"
          alt="Empty Cart"
          className={styles.emptyImage}
        />

        <h2>Your Cart is empty</h2>
        <p>You have no items in your cart.</p>

        <button
          className={styles.shopBtn}
          onClick={() => navigate("/")}
        >
          Back to Shop 
        </button>
      </div>
    </div>
  );
}


  return (
    <div className={styles.cartPage}>
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div key={item.id} className={styles.cartItem}>
          <img src={item.image} alt={item.title} className={styles.cartItemImage} />

          <div className={styles.cartItemInfo}>
            <h4>{item.title}</h4>
            <p>
              <CurrencyFormat amount={item.price} />
            </p>

            <div className={styles.quantityControl}>
              <button onClick={() => dispatch({ type: "INCREASE_QTY", payload: item.id })}>
                ▲
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch({ type: "DECREASE_QTY", payload: item.id })}>
                ▼
              </button>
            </div>

            <button
              className={styles.removeButton}
              onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: item.id })}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {/* Subtotal and Checkout */}
      <div className={styles.cartSummary}>
        <div>
          <h3>
            Subtotal ({totalItems} items): <CurrencyFormat amount={totalPrice} />
          </h3>
        </div>
        <button className={styles.checkoutButton} onClick={handleCheckout}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default CartPage;
