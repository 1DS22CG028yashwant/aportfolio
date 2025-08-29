import './ContactUs.css';

export default function ContactUs() {
  return (
    <section id="contact" className="louvre-contact-section">
      <div className="louvre-contact-container">
        <h2 className="louvre-contact-heading">Get in Touch</h2>
        <p className="louvre-contact-subtitle">Let’s create something timeless together.</p>

        <form className="louvre-contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="louvre-form-group">
            <input type="text" placeholder="Full Name" required />
          </div>
          <div className="louvre-form-group">
            <input type="email" placeholder="Email Address" required />
          </div>
          <div className="louvre-form-group">
            <textarea rows="5" placeholder="Your Message" required></textarea>
          </div>
          <button className="louvre-submit-button" type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}
