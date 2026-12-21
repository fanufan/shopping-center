import "./Navbar.css";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav>
      <h2>ShopCenter</h2>

      <div>
        <a href="/">Home</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <button type="button" onClick={() => {
        document.getElementById("cart")?.scrollIntoView();
      }}>
        Cart ({cartCount})
      </button>
    </nav>
  );
}

export default Navbar;
