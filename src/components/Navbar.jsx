import "./Navbar.css";

function Navbar() {
  return (
    <nav>
      <h2>ShopCenter</h2>

      <div>
        <a href="/">Home</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <button>Cart (0)</button>
    </nav>
  );
}

export default Navbar;
