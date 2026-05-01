import { useState, useEffect, useRef } from "react";
import "./App.css";

const NAV_LINKS = ["Home", "About", "Services", "Trainers", "Pricing", "Contact"];

const SERVICES = [
  { icon: "🏋️", title: "Strength & Conditioning", desc: "Barbell platforms, power racks, free weights. Built for serious lifters." },
  { icon: "🔥", title: "HIIT & Cardio Zone", desc: "High-intensity circuits, treadmills, rowers — torch calories fast." },
  { icon: "🥊", title: "Boxing & MMA", desc: "Full-size ring, heavy bags, sparring pads. Unleash your warrior." },
  { icon: "🧘", title: "Yoga & Recovery", desc: "Dedicated studio for mobility, flexibility, and mindful recovery." },
  { icon: "🍏", title: "Nutrition Coaching", desc: "Customized meal plans and supplement guidance from certified experts." },
  { icon: "📱", title: "Personal Training", desc: "1-on-1 sessions tailored to your body type, goals, and schedule." },
];

const TRAINERS = [
  { name: "Arjun Reddy", role: "Head Strength Coach", exp: "12 yrs", spec: "Powerlifting & Athletic Performance", img: "AR" },
  { name: "Priya Menon", role: "Yoga & Recovery Lead", exp: "8 yrs", spec: "Mobility, Flexibility & Mindfulness", img: "PM" },
  { name: "Karthik Shetty", role: "MMA & Boxing Coach", exp: "10 yrs", spec: "Combat Sports & HIIT", img: "KS" },
  { name: "Divya Rao", role: "Nutrition Specialist", exp: "6 yrs", spec: "Sports Nutrition & Weight Management", img: "DR" },
];

const PLANS = [
  { name: "Starter", price: "999", period: "/ month", features: ["Gym Floor Access", "Locker Room", "2 Group Classes / week", "Basic App Access"], highlight: false },
  { name: "Peak", price: "1,799", period: "/ month", features: ["Full Gym Access", "Unlimited Group Classes", "1 PT Session / month", "Nutrition Consultation", "Premium App Access"], highlight: true },
  { name: "Elite", price: "3,499", period: "/ month", features: ["Everything in Peak", "8 PT Sessions / month", "Monthly Body Composition", "Priority Booking", "Guest Passes (2/mo)"], highlight: false },
];

const TESTIMONIALS = [
  { name: "Rohit V.", text: "Lost 18 kg in 5 months. The trainers genuinely care about your progress.", stars: 5 },
  { name: "Sneha K.", text: "Best gym in Mysuru. The MMA classes are intense and so much fun.", stars: 5 },
  { name: "Mahesh T.", text: "State-of-the-art equipment. Clean, professional, and motivating environment.", stars: 5 },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const scrollTo = (id) => {
    setOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-brand">
        <span className="brand-iron">IRON</span><span className="brand-peak">PEAK</span>
        <span className="brand-tag">FITNESS</span>
      </div>
      <ul className={`nav-links ${open ? "open" : ""}`}>
        {NAV_LINKS.map(l => (
          <li key={l}><button onClick={() => scrollTo(l)}>{l}</button></li>
        ))}
        <li><button className="nav-cta" onClick={() => scrollTo("Contact")}>Join Now</button></li>
      </ul>
      <button className="hamburger" onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <div className="hero-grid" />
        <div className="hero-glow" />
      </div>
      <div className="hero-content">
        <div className="hero-badge">📍 Mysuru, Karnataka</div>
        <h1 className="hero-title">
          <span className="line1">FORGE YOUR</span>
          <span className="line2">STRONGEST</span>
          <span className="line3">SELF.</span>
        </h1>
        <p className="hero-sub">
          IronPeak is Mysuru's most serious fitness destination — premium equipment,
          expert coaches, and a community built around real results.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}>
            Start Free Trial →
          </button>
          <button className="btn-ghost" onClick={() => document.getElementById("services").scrollIntoView({ behavior: "smooth" })}>
            Explore Services
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat"><span className="stat-num">1,200+</span><span>Members</span></div>
          <div className="stat-div" />
          <div className="stat"><span className="stat-num">15+</span><span>Expert Trainers</span></div>
          <div className="stat-div" />
          <div className="stat"><span className="stat-num">8 yrs</span><span>In Mysuru</span></div>
        </div>
      </div>
      <div className="hero-scroll-hint">scroll ↓</div>
    </section>
  );
}

function About() {
  const [ref, inView] = useInView();
  return (
    <section id="about" className="about section" ref={ref}>
      <div className={`about-inner ${inView ? "visible" : ""}`}>
        <div className="about-text">
          <div className="section-label">Our Story</div>
          <h2>Not just a gym.<br /><em>A proving ground.</em></h2>
          <p>IronPeak was founded in 2017 with one belief: that every person in Mysuru deserves access to world-class fitness facilities, coaching, and community — without flying to Bangalore.</p>
          <p>We built 12,000 sq ft of premium training space, brought in coaches with national-level competition experience, and created an environment where beginners and athletes train side by side.</p>
          <div className="about-pills">
            <span>🏅 NSCA Certified Coaches</span>
            <span>🏗️ 12,000 sq ft Facility</span>
            <span>⚡ Open 5 AM – 11 PM</span>
            <span>🅿️ Free Parking</span>
          </div>
        </div>
        <div className="about-visual">
          <div className="av-card av1"><div className="av-num">97%</div><div className="av-label">Member Retention Rate</div></div>
          <div className="av-card av2"><div className="av-num">4.9★</div><div className="av-label">Google Rating</div></div>
          <div className="av-card av3"><div className="av-num">500+</div><div className="av-label">Transformations</div></div>
          <div className="av-bg-text">IRON</div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [ref, inView] = useInView();
  return (
    <section id="services" className="services section" ref={ref}>
      <div className="section-label center">What We Offer</div>
      <h2 className="section-title center">Built for Every <em>Goal.</em></h2>
      <div className={`services-grid ${inView ? "visible" : ""}`}>
        {SERVICES.map((s, i) => (
          <div className="service-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="sc-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <div className="sc-line" />
          </div>
        ))}
      </div>
    </section>
  );
}

function Trainers() {
  const [ref, inView] = useInView();
  return (
    <section id="trainers" className="trainers section" ref={ref}>
      <div className="section-label center">The Team</div>
      <h2 className="section-title center">Coaches Who <em>Deliver.</em></h2>
      <div className={`trainers-grid ${inView ? "visible" : ""}`}>
        {TRAINERS.map((t, i) => (
          <div className="trainer-card" key={i} style={{ animationDelay: `${i * 0.12}s` }}>
            <div className="trainer-avatar">{t.img}</div>
            <div className="trainer-info">
              <h3>{t.name}</h3>
              <div className="trainer-role">{t.role}</div>
              <div className="trainer-meta">
                <span>⏱ {t.exp} experience</span>
                <span>🎯 {t.spec}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  const [ref, inView] = useInView();
  return (
    <section id="pricing" className="pricing section" ref={ref}>
      <div className="section-label center">Membership</div>
      <h2 className="section-title center">Simple, Honest <em>Pricing.</em></h2>
      <div className={`pricing-grid ${inView ? "visible" : ""}`}>
        {PLANS.map((p, i) => (
          <div className={`plan-card ${p.highlight ? "highlight" : ""}`} key={i}>
            {p.highlight && <div className="plan-badge">Most Popular</div>}
            <div className="plan-name">{p.name}</div>
            <div className="plan-price"><span className="plan-rs">₹</span>{p.price}<span className="plan-period">{p.period}</span></div>
            <ul className="plan-features">
              {p.features.map((f, j) => <li key={j}><span className="check">✓</span>{f}</li>)}
            </ul>
            <button className={`plan-btn ${p.highlight ? "plan-btn-primary" : ""}`} onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}>Get Started</button>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="testimonials section">
      <div className="section-label center">Real Results</div>
      <h2 className="section-title center">Members <em>Love Us.</em></h2>
      <div className="testi-grid">
        {TESTIMONIALS.map((t, i) => (
          <div className="testi-card" key={i}>
            <div className="testi-stars">{"★".repeat(t.stars)}</div>
            <p>"{t.text}"</p>
            <div className="testi-name">— {t.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", goal: "", plan: "Peak" });
  const [sent, setSent] = useState(false);
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); setSent(true); };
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
          <a className="whatsapp-btn" href="https://wa.me/918012345678" target="_blank" rel="noreferrer">💬 Chat on WhatsApp</a>
          <div className="map-embed">
            <iframe title="IronPeak Fitness Location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3898.4!2d76.6394!3d12.3051!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70381d572ef9%3A0x2b89abad6c0a1e!2sVijayanagar%2C%20Mysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000" width="100%" height="200" style={{ border: 0, borderRadius: "12px" }} allowFullScreen loading="lazy" />
          </div>
        </div>
        <div className="contact-form-wrap">
          {sent ? (
            <div className="form-success">
              <div className="success-icon">🏆</div>
              <h3>You're on the list!</h3>
              <p>Our team will call you within 24 hours to book your free trial session.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit}>
              <h3>Book a Free Trial</h3>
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
              <button type="submit" className="btn-primary full">Book My Free Trial →</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div><span className="brand-iron">IRON</span><span className="brand-peak">PEAK</span></div>
          <div className="footer-tagline">Forge Your Strongest Self.</div>
        </div>
        <div className="footer-links">
          <div>
            <h4>Quick Links</h4>
            {NAV_LINKS.map(l => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}
          </div>
          <div>
            <h4>Follow Us</h4>
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">YouTube</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 IronPeak Fitness, Mysuru. All rights reserved.</p>
        <p>Built with ❤️ for local business.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Trainers />
      <Pricing />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
