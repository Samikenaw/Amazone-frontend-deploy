// Pages/LandingPage.jsx
import React from "react";
import Carousel from "../Components/Carousel/Carousel";
import Category from "../Components/Catagory/Category";
import Product from "../Components/Product/Product";
import Footer from "../Components/Footer/Footer";

function LandingPage() {
  return (
    <main className="mainContent">
      <Carousel />
      <Category />
      <Product />
      <Footer />
    </main>
  );
}

export default LandingPage;
