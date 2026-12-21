import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <h2 id="about">ShopCenter</h2>

      <p>Simple shopping. Better living.</p>

      <div className="footer-links">
        <a href="/">Home</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <p className="copyright">© 2026 ShopCenter. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
