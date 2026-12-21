import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Welcome to ShopCenter</h1>

        <p>
          Discover amazing products at affordable prices. Everything you need in
          one place.
        </p>

        <button>Shop Now</button>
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
