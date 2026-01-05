import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Rating from "@mui/material/Rating";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

import CurrencyFormat from "../../Components/CurrencyFormat/CurrencyFormat";
import { useCart } from "../../utils/CartContext";
import { ADD_TO_CART } from "../../utils/actionTypes";

import styles from "./ProductPage.module.css";

function ProductPage() {
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false); // feedback state

  const { dispatch } = useCart();

  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${productId}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) return;

    dispatch({
      type: ADD_TO_CART,
      payload: {
        id: product.id,
        title: product.title,
        image: product.image,
        price: product.price,
      },
    });

    setAdded(true); // show feedback
    setTimeout(() => setAdded(false), 1000); // reset after 1s
  };

  return (
    <div className={styles.pageContent}>
      <div className={styles.productContainer}>
        {/* IMAGE */}
        {loading ? (
          <Skeleton height={400} width={400} />
        ) : (
          <img
            src={product.image}
            alt={product.title}
            className={styles.productImage}
          />
        )}

        <div className={styles.productInfo}>
          {/* TITLE */}
          {loading ? <Skeleton height={30} width="80%" /> : <h2>{product.title}</h2>}

          {/* CATEGORY */}
          {loading ? (
            <Skeleton height={20} width={120} />
          ) : (
            <p className={styles.category}>Category: {product.category}</p>
          )}

          {/* RATING */}
          {loading ? (
            <Skeleton height={20} width={120} />
          ) : (
            product.rating && (
              <div className={styles.rating}>
                <Rating value={product.rating.rate} precision={0.5} readOnly />
                <small>({product.rating.count})</small>
              </div>
            )
          )}

          {/* PRICE */}
          {loading ? (
            <Skeleton height={25} width={80} />
          ) : (
            <p className={styles.price}>
              <CurrencyFormat amount={product.price} />
            </p>
          )}

          {/* DESCRIPTION */}
          {loading ? <Skeleton count={3} /> : <p className={styles.description}>{product.description}</p>}

          {/* ADD TO CART */}
          {loading ? (
            <Skeleton height={40} width={140} />
          ) : (
            <button
              className={`${styles.button} ${added ? styles.added : ""}`}
              onClick={handleAddToCart}
            >
              {added ? "Added!" : "Add to Cart"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
