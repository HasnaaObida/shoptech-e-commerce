import React from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import bannerImg from "../assets/photos/Luxury-Private-Label-Cosmetics-Manufacturers-1.webp";

export default function Home() {
  return (
    <div className="home">
      <div className="banner">
        <h1 className="banner-title">Welcome to ShopTech</h1>
        <img src={bannerImg} alt="banner" className="banner-img" />
        <p className="banner-subtitle">
          Selected products just for you, carefully chosen to enhance your beauty.
        </p>
      </div>
 
      <div className="home-container">
        <div className="title-wrapper">
          <span className="line"></span>
          <h1>Popular Products</h1>
          <span className="line"></span>
        </div>

        {products.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </div>
  );
}
