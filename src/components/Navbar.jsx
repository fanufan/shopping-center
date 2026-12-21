import "./Navbar.css";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav>
      <h2><Link to="/">ShopCenter</Link></h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Log in</Link>
        <Link to="/register">Register</Link>
      </div>

      <Link className="cart-link" to="/cart">
        Cart ({cartCount})
      </Link>
    </nav>
  );
}

export default Navbar;
