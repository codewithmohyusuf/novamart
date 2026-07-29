import { IconCheck } from "./Icons";

export default function SuccessModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div
        className="success-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="success-title"
      >
        <div className="success-icon">
          <IconCheck />
        </div>
        <h2 id="success-title">Order Placed Successfully!</h2>
        <p>
          Thank you for shopping with <strong>Jamiu Store</strong>.
          <br />
          Your order has been received and is being processed.
        </p>
        <button className="btn-primary btn-lg" onClick={onClose}>
          Continue Shopping
        </button>
      </div>
    </>
  );
}
