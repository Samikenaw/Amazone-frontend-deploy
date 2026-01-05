import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import styles from "./CategoryPage.module.css";

function CategoryPage() {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/category/${categoryName}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [categoryName]);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className={styles.pageContent}>
      <h2 className={styles.categoryTitle}>{categoryName}</h2>
      <div className={styles.productsGrid}>
        {products.map((prod) => (
          <Link
            key={prod.id}
            to={`/product/${prod.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div className={styles.productCard}>
              <img
                src={prod.image}
                alt={prod.title}
                className={styles.productImage}
              />
              <h4 className={styles.productTitle}>{prod.title}</h4>
              <p className={styles.productPrice}>${prod.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;
