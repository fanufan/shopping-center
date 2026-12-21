import "./Navbar.css";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav>
      <h2><Link to="/">ShopCenter</Link></h2>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/login">Log in</NavLink>
        <NavLink to="/register">Register</NavLink>
      </div>

      <NavLink className="cart-link" to="/cart">
        Cart ({cartCount})
      </NavLink>
    </nav>
  );
}

export default Navbar;
