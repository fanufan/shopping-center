import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <h2>ShopCenter</h2>

      <p>Simple shopping. Better living.</p>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Log in</Link>
        <Link to="/register">Register</Link>
      </div>

      <p className="copyright">© 2026 ShopCenter. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
