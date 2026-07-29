import { Link } from "react-router-dom";
import { IconStar, IconHeart, IconEye, IconCart } from "./Icons";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";

function StarRating({ rating }) {
  const fullStars = Math.floor(rating);
  return (
    <div className="star-rating" aria-label={`Rating: ${rating} out of 5`}>
      {[...Array(5)].map((_, i) => (
        <IconStar
          key={i}
          className={i < fullStars ? "star filled" : "star empty"}
        />
      ))}
      <span className="rating-value">{rating}</span>
    </div>
  );
}

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const fav = isInWishlist(product.id);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {product.badge && (
          <span
            className={`product-badge badge-${product.badge
              .toLowerCase()
              .replace(/\s+/g, "-")
              .replace("%", "")}`}
          >
            {product.badge}
          </span>
        )}
        <button
          className={`fav-btn ${fav ? "active" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={fav ? "Remove from wishlist" : "Add to wishlist"}
        >
          <IconHeart filled={fav} />
        </button>
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
            loading="lazy"
            width="600"
            height="600"
          />
        </Link>
        <div className="product-actions">
          <Link
            to={`/product/${product.id}`}
            className="action-btn"
            aria-label={`View ${product.name}`}
          >
            <IconEye />
            <span>View</span>
          </Link>
          <button
            className="action-btn primary"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            <IconCart />
            <span>Add</span>
          </button>
        </div>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-name-link">
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <StarRating rating={product.rating} />
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">{formatPrice(product.price)}</span>
          <button
            className="btn-add-cart"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
