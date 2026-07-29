import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import products, { formatPrice } from "../data/products";
import ProductCard from "../components/ProductCard";
import { IconStar, IconCart, IconHeart } from "../components/Icons";
import { useStore } from "../context/StoreContext";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) {
    return (
      <div className="page empty-state">
        <h2>Product not found</h2>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  const gallery = product.images?.length ? product.images : [product.image];
  const fav = isInWishlist(product.id);

  return (
    <div className="page product-details-page">
      <nav className="breadcrumb">
        <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> /{" "}
        <span>{product.name}</span>
      </nav>

      <div className="product-details">
        <div className="pd-gallery">
          <div className="pd-main-image">
            <img src={gallery[activeImg]} alt={product.name} />
            {product.badge && <span className="product-badge">{product.badge}</span>}
          </div>
          {gallery.length > 1 && (
            <div className="pd-thumbs">
              {gallery.map((src, i) => (
                <button
                  key={i}
                  className={i === activeImg ? "active" : ""}
                  onClick={() => setActiveImg(i)}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pd-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="star-rating">
            {[...Array(5)].map((_, i) => (
              <IconStar
                key={i}
                className={i < Math.floor(product.rating) ? "star filled" : "star empty"}
              />
            ))}
            <span className="rating-value">
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>
          <p className="pd-price">{formatPrice(product.price)}</p>
          <p className="pd-desc">{product.description}</p>

          {product.specs && (
            <ul className="pd-specs">
              {product.specs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          )}

          <p className="pd-stock">
            {product.stock > 0 ? (
              <span className="in-stock">In stock ({product.stock})</span>
            ) : (
              <span className="out-stock">Out of stock</span>
            )}
          </p>

          <div className="pd-actions">
            <div className="qty-control">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="Increase">+</button>
            </div>
            <button
              className="btn-primary btn-lg"
              onClick={() => addToCart(product, qty)}
              disabled={product.stock === 0}
            >
              <IconCart /> Add to Cart
            </button>
            <button
              className={`icon-btn ${fav ? "active" : ""}`}
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
            >
              <IconHeart filled={fav} />
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <h2>Related Products</h2>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
