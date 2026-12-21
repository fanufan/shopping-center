import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AuthForm from "../components/AuthForm";

function Login() {
  return (
    <>
      <Navbar />
      <main className="auth-page">
        <AuthForm mode="login" />
      </main>
      <Footer />
    </>
  );
}

export default Login;
