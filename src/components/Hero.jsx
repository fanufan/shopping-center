import "./Hero.css";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Welcome to ShopCenter</h1>

        <p>
          Discover amazing products at affordable prices. Everything you need in
          one place.
        </p>

        <Link className="hero-shop-link" to="/products">
          Shop Now
        </Link>
      </div>
      <div className="hero-visual">
        <img
          src="public/images/pc-1.jpg"
          alt="PC from the ShopCenter collection"
        />
      </div>
    </section>
  );
}

export default Hero;
