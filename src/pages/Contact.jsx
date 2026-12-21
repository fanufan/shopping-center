import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./InfoPages.css";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <>
      <Navbar />
      <main className="info-page contact-page">
        <section className="contact-intro">
          <p className="info-eyebrow">CONTACT</p>
          <h1>We’d love to hear from you.</h1>
          <p>
            Have a question or feedback? Send us a message using the form
            below.
          </p>
        </section>

        <section className="contact-panel">
          <div className="contact-note">
            <h2>Get in touch</h2>
            <p>
              Share a few details and your message. We’ll be glad to hear what
              you think.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
            />

            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />

            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              required
            />

            <button type="submit">Send message</button>
            {submitted && (
              <p className="contact-feedback" role="status">
                Thanks for reaching out. This demo form is not connected to a
                message service, so your message was not sent.
              </p>
            )}
          </form>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Contact;
