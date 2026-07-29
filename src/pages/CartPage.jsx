import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";
import { IconPlus, IconMinus, IconTrash, IconBag } from "../components/Icons";

export default function CartPage() {
  const { cart, increaseQty, decreaseQty, removeFromCart, clearCart, cartTotal } = useStore();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const navigate = useNavigate();

  function applyCoupon(e) {
    e.preventDefault();
    if (coupon.toUpperCase() === "NOVA10") {
      setDiscount(0.1);
    } else {
      setDiscount(0);
    }
  }

  const delivery = cartTotal >= 50000 ? 0 : 2500;
  const discountAmt = cartTotal * discount;
  const grand = cartTotal - discountAmt + delivery;

  if (cart.length === 0) {
    return (
      <div className="page empty-state">
        <div className="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven&apos;t added anything yet.</p>
        <Link to="/shop" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="page cart-page">
      <div className="page-header">
        <h1>Shopping Cart</h1>
        <p>{cart.reduce((s, i) => s + i.quantity, 0)} item(s)</p>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {cart.map((item) => (
            <div key={item.id} className="cart-row-item">
              <img src={item.image} alt={item.name} className="cart-row-img" />
              <div className="cart-row-info">
                <Link to={`/product/${item.id}`}><h3>{item.name}</h3></Link>
                <span className="product-category">{item.category}</span>
                <p className="cart-row-price">{formatPrice(item.price)}</p>
              </div>
              <div className="cart-item-controls">
                <button onClick={() => decreaseQty(item.id)} aria-label="Decrease"><IconMinus /></button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)} aria-label="Increase"><IconPlus /></button>
              </div>
              <div className="cart-row-total">{formatPrice(item.price * item.quantity)}</div>
              <button className="cart-remove" onClick={() => removeFromCart(item.id)} aria-label="Remove">
                <IconTrash />
              </button>
            </div>
          ))}
          <button className="btn-clear-cart" onClick={clearCart}>Empty Cart</button>
        </div>

        <aside className="cart-summary-card">
          <h2>Order Summary</h2>
          <form className="coupon-form" onSubmit={applyCoupon}>
            <input
              type="text"
              placeholder="Coupon code (try NOVA10)"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
            />
            <button type="submit" className="btn-primary">Apply</button>
          </form>
          {discount > 0 && <p className="coupon-ok">10% discount applied!</p>}
          <div className="cart-summary">
            <div className="cart-row"><span>Subtotal</span><span>{formatPrice(cartTotal)}</span></div>
            <div className="cart-row"><span>Discount</span><span>−{formatPrice(discountAmt)}</span></div>
            <div className="cart-row">
              <span>Delivery</span>
              <span className={delivery === 0 ? "free" : ""}>{delivery === 0 ? "Free" : formatPrice(delivery)}</span>
            </div>
            <div className="cart-row total"><span>Total</span><strong>{formatPrice(grand)}</strong></div>
          </div>
          <button className="btn-checkout" onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </button>
          <Link to="/shop" className="btn-outline-dark">Continue Shopping</Link>
        </aside>
      </div>
    </div>
  );
}
