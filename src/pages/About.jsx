import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="page about-page">
      <div className="page-header">
        <h1>About NovaMart</h1>
        <p>Shop smarter. Live better.</p>
      </div>

      <section className="about-story">
        <div className="about-story-text">
          <h2>Our Story</h2>
          <p>
            NovaMart was founded with a simple belief: everyone in Nigeria deserves access to
            quality products at fair prices, delivered with care. What started as a small online
            catalogue has grown into a trusted destination for gadgets, fashion, and lifestyle essentials.
          </p>
          <p>
            We carefully curate every item in our store, partnering with reliable suppliers so you
            never have to second-guess quality. From Lagos to Kano, we deliver nationwide.
          </p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700&h=500&fit=crop&q=80"
          alt="NovaMart team and customers"
          className="about-image"
          loading="lazy"
        />
      </section>

      <section className="section">
        <div className="features-grid">
          {[
            { title: "Mission", text: "To make premium products accessible and affordable for every Nigerian household." },
            { title: "Vision", text: "To become Nigeria's most trusted online marketplace for lifestyle and tech." },
            { title: "Values", text: "Integrity, customer-first service, quality assurance, and continuous improvement." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              className="feature-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-grid">
          {[
            { value: "10k+", label: "Happy Customers" },
            { value: "500+", label: "Products" },
            { value: "36", label: "States Covered" },
            { value: "4.8★", label: "Average Rating" },
          ].map((s) => (
            <div key={s.label} className="stat-item">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
