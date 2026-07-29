import { Link } from "react-router-dom";
import {
  IconGithub,
  IconLinkedin,
  IconFacebook,
  IconInstagram,
  IconTwitter,
  IconWhatsapp,
  IconMail,
} from "./Icons";
import { toast } from "react-toastify";

export default function Footer() {
  function handleNewsletter(e) {
    e.preventDefault();
    toast.success("Thanks for subscribing!");
    e.target.reset();
  }

  return (
    <footer className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link to="/" className="logo footer-logo">
            <span className="logo-mark">✦</span>
            <h2>NovaMart</h2>
          </Link>
          <p>
            Shop smarter. Live better. Your trusted destination for premium
            gadgets, fashion, and lifestyle products across Nigeria.
          </p>
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <IconGithub />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <IconLinkedin />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <IconFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <IconInstagram />
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X">
              <IconTwitter />
            </a>
            <a href="https://wa.me/2348012345678" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <IconWhatsapp />
            </a>
            <a href="mailto:hello@novamart.ng" aria-label="Email">
              <IconMail />
            </a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Shop</h3>
          <ul>
            <li><Link to="/shop">All Products</Link></li>
            <li><Link to="/categories">Categories</Link></li>
            <li><Link to="/shop?sort=newest">New Arrivals</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/shipping">Shipping & Returns</Link></li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h3>Newsletter</h3>
          <p>Get exclusive deals and new arrivals in your inbox.</p>
          <form onSubmit={handleNewsletter} className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              required
              aria-label="Email for newsletter"
            />
            <button type="submit" className="btn-primary">
              Subscribe
            </button>
          </form>
          <div className="footer-legal-links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} NovaMart. All rights reserved.</p>
        <p className="built-with">Built with React + Vite</p>
      </div>
    </footer>
  );
}
