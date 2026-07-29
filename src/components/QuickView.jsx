import { IconStar, IconX, IconCart } from "./Icons";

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

export default function QuickView({ product, isOpen, onClose, onAddToCart }) {
  if (!isOpen || !product) return null;

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div
        className="quick-view-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close quick view"
        >
          <IconX />
        </button>
        <div className="quick-view-content">
          <div className="quick-view-image">
            <img src={product.image} alt={product.name} loading="lazy" />
            {product.badge && (
              <span className="product-badge">{product.badge}</span>
            )}
          </div>
          <div className="quick-view-details">
            <span className="product-category">{product.category}</span>
            <h2 id="quick-view-title">{product.name}</h2>
            <StarRating rating={product.rating} />
            <p className="quick-view-price">₦{product.price.toFixed(2)}</p>
            <p className="quick-view-desc">{product.description}</p>
            <button
              className="btn-primary btn-lg"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
            >
              <IconCart /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
