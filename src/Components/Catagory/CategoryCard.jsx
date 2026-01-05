// CategoryCard.jsx
// import React from "react";
import styles from "./CategoryCard.module.css";

function CategoryCard({ title, image }) {
  return (
    <div className={styles.categoryCard}>
      <img src={image} alt={title} className={styles.categoryImage} />
      <h3>{title}</h3>
      <p>Shop Now</p>
    </div>
  );
}

export default CategoryCard;
