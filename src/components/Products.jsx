import "./Products.css";
import { useCart } from "../context/CartContext";

const products = [
  {
    id: "phone-1",
    name: "Product One",
    price: 45,
    image: "/images/phone1.jpg",
  },
  {
    id: "iphone",
    name: "Product Two",
    price: 35,
    image: "/images/iphone.jpg",
  },
  {
    id: "pc-1",
    name: "Product Three",
    price: 65,
    image: "/images/pc1.jpg",
  },
  {
    id: "headset",
    name: "Product Four",
    price: 25,
    image: "/images/headset.jpg",
  },
];

function Products() {
  const { addToCart } = useCart();

  return (
    <section className="products" id="products">
      <h2>Our Products</h2>
      <p>Explore our latest collection</p>

      <div className="product-container">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button type="button" onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Products;
