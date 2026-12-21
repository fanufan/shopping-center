import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AuthForm from "../components/AuthForm";

function Register() {
  return (
    <>
      <Navbar />
      <main className="auth-page">
        <AuthForm mode="register" />
      </main>
      <Footer />
    </>
  );
}

export default Register;
