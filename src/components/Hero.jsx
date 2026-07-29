import { IconArrowRight, IconTruck, IconShield, IconUndo } from "./Icons";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-text">
          <span className="hero-eyebrow">Premium Quality • Fast Delivery</span>
          <h1>
            Discover Products
            <br />
            That Elevate Your
            <br />
            <span className="hero-highlight">Everyday Life</span>
          </h1>
          <p className="hero-sub">
            Shop curated gadgets, fashion, and lifestyle essentials. Quality
            you&apos;ll love, prices that make sense.
          </p>
          <div className="hero-ctas">
            <a href="#products" className="btn-primary btn-lg">
              Shop Now <IconArrowRight />
            </a>
            <a href="#products" className="btn-outline btn-lg">
              Browse Categories
            </a>
          </div>
          <div className="hero-features">
            <div className="hero-feature">
              <IconTruck />
              <span>Free Shipping</span>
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
        </div>
        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop&q=80"
            alt="Modern shopping experience with curated products"
            className="hero-image"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
