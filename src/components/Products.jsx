import "./Products.css";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import products from "../data/products";

function Products({ limit }) {
  const { addToCart } = useCart();
  const visibleProducts = limit ? products.slice(0, limit) : products;

  return (
    <section className="products" id="products">
      <h2>{limit ? "Featured Products" : "Our Products"}</h2>
      <p>Explore our latest collection</p>

      <div className="product-container">
        {visibleProducts.map((product) => (
          <article className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>
              <Link to={`/products/${product.id}`}>{product.name}</Link>
            </h3>
            <p>${product.price}</p>
            <button type="button" onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </article>
        ))}
      </div>
      {limit && (
        <Link className="view-all-products" to="/products">
          View all products
        </Link>
      )}
    </section>
  );
}

export default Products;
