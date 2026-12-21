import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

function Checkout() {
  const { cartItems, cartCount } = useCart();
  const [message, setMessage] = useState("");
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  function handleSubmit(event) {
    event.preventDefault();
    setMessage(
      "Checkout is not connected to order or payment processing. No order has been placed.",
    );
  }

  return (
    <>
      <Navbar />
      <main className="checkout-page">
        <div className="checkout-heading">
          <p className="checkout-eyebrow">ORDER CHECKOUT</p>
          <h1>Complete your order</h1>
          <p>Review your items and enter your delivery details.</p>
        </div>

        {cartItems.length === 0 ? (
          <section className="checkout-empty">
            <h2>Your cart is empty</h2>
            <p>Add products to your cart before checking out.</p>
            <Link to="/products">Browse products</Link>
          </section>
        ) : (
          <div className="checkout-layout">
            <form className="checkout-form" onSubmit={handleSubmit}>
              <section className="checkout-section">
                <h2>Contact information</h2>
                <div className="checkout-fields">
                  <label className="field-full" htmlFor="checkout-email">
                    Email address
                    <input
                      id="checkout-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                    />
                  </label>
                  <label className="field-full" htmlFor="checkout-phone">
                    Phone number <span>(optional)</span>
                    <input
                      id="checkout-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                    />
                  </label>
                </div>
              </section>

              <section className="checkout-section">
                <h2>Delivery address</h2>
                <div className="checkout-fields">
                  <label htmlFor="checkout-first-name">
                    First name
                    <input
                      id="checkout-first-name"
                      name="firstName"
                      autoComplete="given-name"
                      required
                    />
                  </label>
                  <label htmlFor="checkout-last-name">
                    Last name
                    <input
                      id="checkout-last-name"
                      name="lastName"
                      autoComplete="family-name"
                      required
                    />
                  </label>
                  <label className="field-full" htmlFor="checkout-address">
                    Street address
                    <input
                      id="checkout-address"
                      name="address"
                      autoComplete="address-line1"
                      required
                    />
                  </label>
                  <label className="field-full" htmlFor="checkout-apartment">
                    Apartment, suite, etc. <span>(optional)</span>
                    <input
                      id="checkout-apartment"
                      name="apartment"
                      autoComplete="address-line2"
                    />
                  </label>
                  <label htmlFor="checkout-city">
                    City
                    <input
                      id="checkout-city"
                      name="city"
                      autoComplete="address-level2"
                      required
                    />
                  </label>
                  <label htmlFor="checkout-region">
                    State / province / region
                    <input
                      id="checkout-region"
                      name="region"
                      autoComplete="address-level1"
                      required
                    />
                  </label>
                  <label htmlFor="checkout-postal">
                    Postal code
                    <input
                      id="checkout-postal"
                      name="postalCode"
                      autoComplete="postal-code"
                      required
                    />
                  </label>
                  <label htmlFor="checkout-country">
                    Country
                    <input
                      id="checkout-country"
                      name="country"
                      autoComplete="country-name"
                      required
                    />
                  </label>
                </div>
              </section>

              <p className="checkout-demo-note">
                Payment processing is not available in this demo. Do not enter
                payment details here.
              </p>
              <button className="place-order-button" type="submit">
                Place order
              </button>
              {message && (
                <p className="checkout-feedback" role="status">
                  {message}
                </p>
              )}
              <Link className="return-to-cart" to="/cart">
                Return to cart
              </Link>
            </form>

            <aside className="order-summary">
              <h2>Your order</h2>
              <ul>
                {cartItems.map((item) => (
                  <li className="order-item" key={item.id}>
                    <img src={item.image} alt="" />
                    <div className="order-item-info">
                      <strong>{item.name}</strong>
                      <span>Qty: {item.quantity}</span>
                    </div>
                    <span className="order-item-price">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="order-totals">
                <p>
                  <span>Subtotal ({cartCount} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </p>
                <p>
                  <span>Shipping</span>
                  <span>Free</span>
                </p>
                <p className="order-total">
                  <strong>Total</strong>
                  <strong>${subtotal.toFixed(2)}</strong>
                </p>
              </div>
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default Checkout;
