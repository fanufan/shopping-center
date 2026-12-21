import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import products from "../data/products";
import "./ProductDetails.css";

function ProductDetails() {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const product = products.find((item) => item.id === productId);

  return (
    <>
      <Navbar />
      <main>
        {product ? (
          <section className="product-details">
            <img src={product.image} alt={product.name} />
            <div className="product-details-content">
              <p className="product-details-eyebrow">SHOPCENTER COLLECTION</p>
              <h1>{product.name}</h1>
              <p className="product-details-price">${product.price.toFixed(2)}</p>
              <p className="product-details-description">
                A great addition to your everyday essentials. Add it to your
                cart to keep it with your other picks.
              </p>
              <button type="button" onClick={() => addToCart(product)}>
                Add to Cart
              </button>
              <Link to="/products">Back to products</Link>
            </div>
          </section>
        ) : (
          <section className="product-not-found">
            <h1>Product not found</h1>
            <p>This product may have been removed or the link may be incorrect.</p>
            <Link to="/products">Browse products</Link>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

export default ProductDetails;
