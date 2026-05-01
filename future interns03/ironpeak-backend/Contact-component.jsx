// ─────────────────────────────────────────────────────────
// REPLACE your entire Contact() function in App.jsx with this
// ─────────────────────────────────────────────────────────

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", goal: "", plan: "Peak" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setMessage(data.message);
        setForm({ name: "", phone: "", goal: "", plan: "Peak" });
      } else {
        setStatus("error");
        setMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setStatus("error");
      setMessage("Could not connect to server. Please try again.");
    }
  };

  return (
    <section id="contact" className="contact section">
      <div className="contact-inner">
        <div className="contact-info">
          <div className="section-label">Get In Touch</div>
          <h2>Start Your <em>Free Trial</em> Today.</h2>
          <p>Drop your details and our team will reach out within 24 hours to schedule your complimentary first session.</p>
          <div className="contact-details">
            <div className="cd-item">📍 <span>#42, Vijayanagar 2nd Stage, Mysuru – 570017</span></div>
            <div className="cd-item">📞 <a href="tel:+918012345678">+91 80123 45678</a></div>
            <div className="cd-item">✉️ <a href="mailto:hello@ironpeakfitness.in">hello@ironpeakfitness.in</a></div>
            <div className="cd-item">🕐 <span>Mon–Sun: 5:00 AM – 11:00 PM</span></div>
          </div>
          <a className="whatsapp-btn" href="https://wa.me/918012345678" target="_blank" rel="noreferrer">
            💬 Chat on WhatsApp
          </a>
          <div className="map-embed">
            <iframe
              title="IronPeak Fitness Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3898.4!2d76.6394!3d12.3051!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70381d572ef9%3A0x2b89abad6c0a1e!2sVijayanagar%2C%20Mysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%" height="200" style={{ border: 0, borderRadius: "12px" }} allowFullScreen loading="lazy"
            />
          </div>
        </div>

        <div className="contact-form-wrap">
          {status === "success" ? (
            <div className="form-success">
              <div className="success-icon">🏆</div>
              <h3>You're on the list!</h3>
              <p>{message}</p>
              <button className="btn-primary" style={{ marginTop: "24px" }} onClick={() => setStatus("idle")}>
                Submit Another
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit}>
              <h3>Book a Free Trial</h3>

              {status === "error" && (
                <div className="form-error">⚠️ {message}</div>
              )}

              <div className="form-group">
                <label>Full Name</label>
                <input name="name" value={form.name} onChange={handle} placeholder="Your name" required />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input name="phone" value={form.phone} onChange={handle} placeholder="+91 XXXXX XXXXX" required />
              </div>
              <div className="form-group">
                <label>Your Fitness Goal</label>
                <select name="goal" value={form.goal} onChange={handle} required>
                  <option value="">Select a goal</option>
                  <option>Weight Loss</option>
                  <option>Muscle Gain</option>
                  <option>Athletic Performance</option>
                  <option>General Fitness</option>
                  <option>Stress Relief / Wellness</option>
                </select>
              </div>
              <div className="form-group">
                <label>Interested Plan</label>
                <select name="plan" value={form.plan} onChange={handle}>
                  <option>Starter</option>
                  <option>Peak</option>
                  <option>Elite</option>
                </select>
              </div>

              <button type="submit" className="btn-primary full" disabled={status === "loading"}>
                {status === "loading" ? "Submitting..." : "Book My Free Trial →"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
