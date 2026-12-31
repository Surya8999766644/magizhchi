function Contact() {
  return (
    <section className="page contact">

      <h1 className="section-title">
        Contact <div></div> Me
      </h1>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Let's Build Something Amazing!</h2>

          <p>📞 +91 9360446857</p>

          <p>📧 surya@gmail.com</p>

          <p>📍 virudhunagar, India</p>

        </div>

        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for contacting me!");
            e.target.reset();
          }}
        >

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <textarea
            placeholder="Your Message"
            required
          />

          <button type="submit">
            Send Message 🚀
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;