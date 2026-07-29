import {
  IconX,
  IconPlus,
  IconMinus,
  IconTrash,
  IconBag,
} from "./Icons";

export default function Cart({
  cart,
  isOpen,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
  onCheckout,
  isCheckingOut,
}) {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (!isOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="cart-header">
          <h2 id="cart-title">
            <IconBag /> Your Cart
            {cart.length > 0 && (
              <span className="cart-count-label">
                ({cart.reduce((s, i) => s + i.quantity, 0)})
              </span>
            )}
          </h2>
          <button
            className="cart-close"
            onClick={onClose}
            aria-label="Close cart"
          >
            <IconX />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <div className="empty-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Looks like you haven&apos;t added anything yet.</p>
            <button className="btn-primary" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="cart-items">
              {cart.map((item) => (
                <li key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                    loading="lazy"
                  />
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p className="cart-item-price">
                      ₦{item.price.toFixed(2)}
                    </p>
                    <div className="cart-item-controls">
                      <button
                        onClick={() => onDecrease(item.id)}
                        aria-label="Decrease quantity"
                        disabled={isCheckingOut}
                      >
                        <IconMinus />
                      </button>
                      <span aria-label={`Quantity: ${item.quantity}`}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onIncrease(item.id)}
                        aria-label="Increase quantity"
                        disabled={isCheckingOut}
                      >
                        <IconPlus />
                      </button>
                      <button
                        className="cart-remove"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                        disabled={isCheckingOut}
                      >
                        <IconTrash />
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-total">
                    ₦{(item.price * item.quantity).toFixed(2)}
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-footer">
              <div className="cart-summary">
                <div className="cart-row">
                  <span>Subtotal</span>
                  <span>₦{subtotal.toFixed(2)}</span>
                </div>
                <div className="cart-row">
                  <span>Shipping</span>
                  <span className="free">Free</span>
                </div>
                <div className="cart-row total">
                  <span>Total</span>
                  <strong>₦{subtotal.toFixed(2)}</strong>
                </div>
              </div>
              <button
                className="btn-checkout"
                onClick={onCheckout}
                disabled={isCheckingOut}
              >
                {isCheckingOut ? (
                  <span className="spinner" aria-label="Processing" />
                ) : (
                  "Checkout"
                )}
              </button>
              <button
                className="btn-clear-cart"
                onClick={onClear}
                disabled={isCheckingOut}
              >
                Empty Cart
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
