import React from "react";
import { Link } from "react-router-dom";
import CategoryCard from "./CategoryCard";
import { categoryData } from "./CategoryFullInfo";
import styles from "./Category.module.css";

function Category() {
  return (
    <div className={styles.categoryContainer}>
      {categoryData.map((cat) => {
        // Map your display titles to FakeStore API categories
        let apiCategory = "";
        switch (cat.title.toLowerCase()) {
          case "men's clothing":
            apiCategory = "men's clothing";
            break;
          case "jewelry":
            apiCategory = "jewelery";
            break;
          case "electronics":
            apiCategory = "electronics";
            break;
          case "discover fashion trends":
            apiCategory = "women's clothing";
            break;
          default:
            apiCategory = "";
        }

        return (
          <Link
            key={cat.id}
            to={`/category/${encodeURIComponent(apiCategory)}`}
            className={styles.linkWrapper}
          >
            <CategoryCard title={cat.title} image={cat.image} />
          </Link>
        );
      })}
    </div>
  );
}

export default Category;
