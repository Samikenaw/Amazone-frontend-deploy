import { useState, useEffect } from "react";
import styles from "./Carousel.module.css";
import { carouselImages } from "../../data";

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.carousel}>
      <img
        src={carouselImages[currentIndex]}
        alt="carousel"
        className={styles.image}
      />
    </div>
  );
}

export default Carousel;
