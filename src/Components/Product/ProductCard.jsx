import React from "react";
import { Link } from "react-router-dom";
import Rating from "@mui/material/Rating";
import CurrencyFormat from "../../Components/CurrencyFormat/CurrencyFormat";
import styles from "./Product.module.css";

function ProductCard({ id, title, image, price, rating }) {
  return (
    <Link to={`/product/${id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div className={styles.card}>
        <img src={image} alt={title} className={styles.image} />

        <h3 className={styles.title}>{title}</h3>

        <div className={styles.rating}>
          <Rating
            value={rating.rate}
            precision={0.5}
            readOnly
          />
          <small>({rating.count})</small>
        </div>

        <p className={styles.price}>
          <CurrencyFormat amount={price} />
        </p>

        <button className={styles.button}>Add to Cart</button>
      </div>
    </Link>
  );
}

export default ProductCard;
