import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";
import { toast } from "react-toastify";
import { IconCheck } from "../components/Icons";

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", address: "", city: "", state: "", payment: "card",
  });

  const delivery = cartTotal >= 50000 ? 0 : 2500;
  const grand = cartTotal + delivery;

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (cart.length === 0) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      clearCart();
      toast.success("Order placed successfully!");
    }, 2000);
  }

  if (cart.length === 0 && !success) {
    return (
      <div className="page empty-state">
        <h2>Nothing to checkout</h2>
        <Link to="/shop" className="btn-primary">Go Shopping</Link>
      </div>
    );
  }

  if (success) {
    return (
      <div className="page empty-state success-page">
        <div className="success-icon"><IconCheck /></div>
        <h2>Order Placed Successfully!</h2>
        <p>Thank you for shopping with <strong>NovaMart</strong>. Your order has been received and is being processed.</p>
        <button className="btn-primary btn-lg" onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="page checkout-page">
      <div className="page-header">
        <h1>Checkout</h1>
      </div>
      <form className="checkout-layout" onSubmit={handleSubmit}>
        <div className="checkout-form">
          <h2>Shipping Details</h2>
          <div className="form-grid">
            <label>
              Full Name
              <input name="name" required value={form.name} onChange={handleChange} />
            </label>
            <label>
              Email
              <input name="email" type="email" required value={form.email} onChange={handleChange} />
            </label>
            <label>
              Phone
              <input name="phone" type="tel" required value={form.phone} onChange={handleChange} />
            </label>
            <label className="full">
              Address
              <input name="address" required value={form.address} onChange={handleChange} />
            </label>
            <label>
              City
              <input name="city" required value={form.city} onChange={handleChange} />
            </label>
            <label>
              State
              <input name="state" required value={form.state} onChange={handleChange} />
            </label>
          </div>

          <h2>Payment Method</h2>
          <div className="payment-options">
            {["card", "transfer", "cod"].map((m) => (
              <label key={m} className={`payment-option ${form.payment === m ? "active" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value={m}
                  checked={form.payment === m}
                  onChange={handleChange}
                />
                {m === "card" ? "Card Payment" : m === "transfer" ? "Bank Transfer" : "Cash on Delivery"}
              </label>
            ))}
          </div>
        </div>

        <aside className="cart-summary-card">
          <h2>Order Summary</h2>
          <ul className="checkout-items">
            {cart.map((i) => (
              <li key={i.id}>
                <span>{i.name} × {i.quantity}</span>
                <span>{formatPrice(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="cart-summary">
            <div className="cart-row"><span>Subtotal</span><span>{formatPrice(cartTotal)}</span></div>
            <div className="cart-row">
              <span>Delivery</span>
              <span className={delivery === 0 ? "free" : ""}>{delivery === 0 ? "Free" : formatPrice(delivery)}</span>
            </div>
            <div className="cart-row total"><span>Total</span><strong>{formatPrice(grand)}</strong></div>
          </div>
          <button type="submit" className="btn-checkout" disabled={loading}>
            {loading ? <span className="spinner" /> : "Place Order"}
          </button>
        </aside>
      </form>
    </div>
  );
}
