import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./InfoPages.css";

function About() {
  return (
    <>
      <Navbar />
      <main className="info-page about-page">
        <section className="info-hero">
          <p className="info-eyebrow">ABOUT SHOPCENTER</p>
          <h1>Everyday shopping, made simpler.</h1>
          <p>
            We bring useful products together in one convenient place, so you
            can spend less time searching and more time enjoying what you find.
          </p>
          <Link className="info-primary-link" to="/products">
            Explore our products
          </Link>
        </section>

        <section className="about-content">
          <div>
            <p className="info-eyebrow">WHAT WE BELIEVE</p>
            <h2>Good shopping should feel easy.</h2>
          </div>
          <p>
            ShopCenter is built around a straightforward idea: finding
            something you need should be clear and convenient. Browse our
            collection, compare your choices, and keep everything together in
            your cart.
          </p>
        </section>

        <section className="about-values" aria-label="ShopCenter values">
          <article>
            <span>01</span>
            <h3>A considered collection</h3>
            <p>A simple selection of products for everyday life.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Simple to browse</h3>
            <p>Find what you are looking for without the clutter.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Shopping in one place</h3>
            <p>Keep track of your picks with a convenient shopping cart.</p>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default About;
