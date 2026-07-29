import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import products, { categories, formatPrice } from "../data/products";
import ProductCard from "../components/ProductCard";
import {
  IconArrowRight,
  IconTruck,
  IconShield,
  IconUndo,
  IconStar,
} from "../components/Icons";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45 },
  }),
};

export default function Home() {
  const featured = products.slice(0, 8);
  const offers = products.filter((p) => p.badge);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <motion.div
            className="hero-text"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <span className="hero-eyebrow">Premium Quality • Nationwide Delivery</span>
            <h1>
              Shop Smarter.
              <br />
              <span className="hero-highlight">Live Better.</span>
            </h1>
            <p className="hero-sub">
              Discover curated gadgets, fashion, and lifestyle essentials.
              Quality products delivered across Nigeria at prices you&apos;ll love.
            </p>
            <div className="hero-ctas">
              <Link to="/shop" className="btn-primary btn-lg">
                Shop Now <IconArrowRight />
              </Link>
              <Link to="/categories" className="btn-outline btn-lg">
                Browse Categories
              </Link>
            </div>
            <div className="hero-features">
              <div className="hero-feature">
                <IconTruck />
                <span>Free Shipping ₦50k+</span>
              </div>
              <div className="hero-feature">
                <IconShield />
                <span>Secure Payment</span>
              </div>
              <div className="hero-feature">
                <IconUndo />
                <span>Easy Returns</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&h=700&fit=crop&q=80"
              alt="NovaMart shopping experience"
              className="hero-image"
              loading="eager"
            />
          </motion.div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="section-header">
          <h2>Shop by Category</h2>
          <Link to="/categories" className="section-link">
            View all <IconArrowRight />
          </Link>
        </div>
        <div className="category-grid">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <Link
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="category-card"
              >
                <span className="category-card-icon">{cat.icon}</span>
                <h3>{cat.name}</h3>
                <p>{cat.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section section-alt">
        <div className="section-header">
          <h2>Featured Products</h2>
          <Link to="/shop" className="section-link">
            View all <IconArrowRight />
          </Link>
        </div>
        <div className="product-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* SPECIAL OFFERS */}
      {offers.length > 0 && (
        <section className="section">
          <div className="section-header">
            <h2>Special Offers</h2>
          </div>
          <div className="product-grid">
            {offers.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* WHY CHOOSE US */}
      <section className="section section-alt">
        <div className="section-header centered">
          <h2>Why Choose NovaMart?</h2>
          <p className="section-sub">
            We make online shopping simple, secure, and satisfying.
          </p>
        </div>
        <div className="features-grid">
          {[
            { icon: "🚚", title: "Fast Delivery", text: "Nationwide shipping with tracking on every order." },
            { icon: "🔒", title: "Secure Payments", text: "Multiple payment options with buyer protection." },
            { icon: "💬", title: "24/7 Support", text: "Friendly help whenever you need it." },
            { icon: "✅", title: "Quality Assured", text: "Curated products from trusted brands only." },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              className="feature-card"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* STATS */}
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

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="section-header centered">
          <h2>What Customers Say</h2>
        </div>
        <div className="testimonials-grid">
          {[
            { name: "Adaobi O.", text: "Fast delivery and genuine products. NovaMart is my go-to store now!", rating: 5 },
            { name: "Chinedu K.", text: "Great prices on gadgets. The gaming laptop I ordered exceeded expectations.", rating: 5 },
            { name: "Fatima A.", text: "Customer support helped me track my order quickly. Highly recommend!", rating: 4 },
          ].map((t, i) => (
            <motion.div
              key={t.name}
              className="testimonial-card"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="testimonial-stars">
                {[...Array(t.rating)].map((_, j) => (
                  <IconStar key={j} className="star filled" />
                ))}
              </div>
              <p>&ldquo;{t.text}&rdquo;</p>
              <strong>{t.name}</strong>
            </motion.div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER CTA */}
      <section className="newsletter-banner">
        <div className="newsletter-banner-inner">
          <h2>Stay in the loop</h2>
          <p>Subscribe for exclusive deals, new arrivals, and shopping tips.</p>
          <Link to="/contact" className="btn-primary btn-lg">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
