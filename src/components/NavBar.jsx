import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { IconBag, IconMenu, IconX, IconHeart } from "./Icons";
import { useStore } from "../context/StoreContext";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, wishlist, theme, toggleTheme } = useStore();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="nav-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-mark">✦</span>
          <h1>NovaMart</h1>
        </Link>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li>
            <NavLink to="/" end onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" onClick={closeMenu}>
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink to="/categories" onClick={closeMenu}>
              Categories
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={closeMenu}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" onClick={closeMenu}>
              Contact
            </NavLink>
          </li>
        </ul>

        <div className="nav-actions">
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          <Link
            to="/wishlist"
            className="icon-btn"
            aria-label={`Wishlist, ${wishlist.length} items`}
            onClick={closeMenu}
          >
            <IconHeart filled={wishlist.length > 0} />
            {wishlist.length > 0 && (
              <span className="nav-badge">{wishlist.length}</span>
            )}
          </Link>

          <Link
            to="/cart"
            className="icon-btn cart-btn"
            aria-label={`Cart, ${cartCount} items`}
            onClick={closeMenu}
          >
            <IconBag />
            {cartCount > 0 && (
              <span className="nav-badge" key={cartCount}>
                {cartCount}
              </span>
            )}
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <IconX /> : <IconMenu />}
          </button>
        </div>
      </div>
    </nav>
  );
}
