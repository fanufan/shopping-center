import "./Products.css";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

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
  {
    id: "smartphone-pro",
    name: "Smartphone Pro",
    price: 899,
    image: "/images/5857088133701242787.jpg",
  },
  {
    id: "smartwatch-black",
    name: "Smartwatch",
    price: 59,
    image: "/images/5857088133701242788.jpg",
  },
  {
    id: "foldable-phone",
    name: "Foldable Smartphone",
    price: 799,
    image: "/images/5857088133701242790.jpg",
  },
  {
    id: "fitness-watch",
    name: "Fitness Smartwatch",
    price: 49,
    image: "/images/5857088133701242791.jpg",
  },
  {
    id: "smart-tv",
    name: "Smart TV",
    price: 499,
    image: "/images/5857088133701242792.jpg",
  },
  {
    id: "smartwatch-color",
    name: "Color Smartwatch",
    price: 69,
    image: "/images/image2.jpg",
  },
  {
    id: "tecno-smartphone",
    name: "Tecno Smartphone",
    price: 179,
    image: "/images/image4.jpg",
  },
  {
    id: "laptop",
    name: "Laptop",
    price: 699,
    image: "/images/image7.jpg",
  },
  {
    id: "laptop-green",
    name: "Laptop",
    price: 749,
    image: "/images/pc-1.jpg",
  },
];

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
            <h3>{product.name}</h3>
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
