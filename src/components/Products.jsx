import "./Products.css";

function Products() {
  return (
    <section className="products" id="products">
      <h2>Our Products</h2>
      <p>Explore our latest collection</p>

      <div className="product-container">
        <div className="product-card">
          <img src="/images/phone1.jpg" alt="Product 1" />
          <h3>Product One</h3>
          <p>$45</p>
          <button>Add to Cart</button>
        </div>

        <div className="product-card">
          <img src="/images/iphone.jpg" alt="Product 2" />
          <h3>Product Two</h3>
          <p>$35</p>
          <button>Add to Cart</button>
        </div>

        <div className="product-card">
          <img src="/images/pc1.jpg" alt="Product 3" />
          <h3>Product Three</h3>
          <p>$65</p>
          <button>Add to Cart</button>
        </div>

        <div className="product-card">
          <img src="/images/headset.jpg" alt="Product 4" />
          <h3>Product Four</h3>
          <p>$25</p>
          <button>Add to Cart</button>
        </div>
      </div>
    </section>
  );
}

export default Products;
