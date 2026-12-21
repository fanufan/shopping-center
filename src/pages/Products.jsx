import Navbar from "../components/Navbar";
import ProductList from "../components/Products";
import Footer from "../components/Footer";

function Products() {
  return (
    <>
      <Navbar />
      <main>
        <ProductList />
      </main>
      <Footer />
    </>
  );
}

export default Products;
