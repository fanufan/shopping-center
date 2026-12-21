import { useState } from "react";
import { Link } from "react-router-dom";
import "./AuthForm.css";

function PasswordField({ id, label, name, autoComplete }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <>
      <label htmlFor={id}>{label}</label>
      <span className="password-input">
        <input
          id={id}
          name={name}
          type={isVisible ? "text" : "password"}
          autoComplete={autoComplete}
          minLength={8}
          required
        />
        <button
          className="password-toggle"
          type="button"
          aria-label={isVisible ? "Hide password" : "Show password"}
          aria-pressed={isVisible}
          onClick={() => setIsVisible((visible) => !visible)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {isVisible ? (
              <>
                <path d="M3 3l18 18" />
                <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                <path d="M9.9 5.2A10.8 10.8 0 0112 5c5.5 0 9 7 9 7a14.5 14.5 0 01-3 3.8" />
                <path d="M6.2 6.2C4.1 7.6 3 12 3 12s3.5 7 9 7a10.7 10.7 0 004.1-.8" />
              </>
            ) : (
              <>
                <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" />
                <circle cx="12" cy="12" r="3" />
              </>
            )}
          </svg>
        </button>
      </span>
    </>
  );
}

function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (
      isRegister &&
      formData.get("password") !== formData.get("confirmPassword")
    ) {
      setMessage("The passwords do not match.");
      return;
    }

    setMessage(
      `The ${isRegister ? "registration" : "login"} service is not connected yet. Your information was not sent or saved.`,
    );
  }

  return (
    <section className="auth-card">
      <p className="auth-eyebrow">SHOPCENTER ACCOUNT</p>
      <h1>{isRegister ? "Create your account" : "Welcome back"}</h1>
      <p className="auth-intro">
        {isRegister
          ? "Register to get started with ShopCenter."
          : "Log in to continue to your ShopCenter account."}
      </p>

      <form className="auth-form" onSubmit={handleSubmit}>
        {isRegister && (
          <>
            <label htmlFor="auth-name">Full name</label>
            <input
              id="auth-name"
              name="name"
              type="text"
              autoComplete="name"
              required
            />
          </>
        )}

        <label htmlFor="auth-email">Email address</label>
        <input
          id="auth-email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />

        <PasswordField
          id="auth-password"
          label="Password"
          name="password"
          autoComplete={isRegister ? "new-password" : "current-password"}
        />

        {isRegister && (
          <PasswordField
            id="auth-confirm-password"
            label="Confirm password"
            name="confirmPassword"
            autoComplete="new-password"
          />
        )}

        <button type="submit">
          {isRegister ? "Create account" : "Log in"}
        </button>
        {message && (
          <p className="auth-feedback" role="status">
            {message}
          </p>
        )}
      </form>

      <p className="auth-switch">
        {isRegister ? "Already have an account?" : "New to ShopCenter?"}{" "}
        <Link to={isRegister ? "/login" : "/register"}>
          {isRegister ? "Log in" : "Create an account"}
        </Link>
      </p>
    </section>
  );
}

export default AuthForm;
