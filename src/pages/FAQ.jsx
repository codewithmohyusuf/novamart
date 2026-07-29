import { useState } from "react";

const faqs = [
  { q: "How long does shipping take?", a: "Orders within Lagos typically arrive in 1–2 business days. Nationwide delivery takes 3–7 business days depending on your location." },
  { q: "What is your return policy?", a: "You can return unused items within 7 days of delivery. The product must be in original packaging with all accessories." },
  { q: "How do refunds work?", a: "Once we receive and inspect your return, refunds are processed within 5–10 business days to your original payment method." },
  { q: "What payment methods do you accept?", a: "We accept debit/credit cards, bank transfers, and cash on delivery for eligible orders." },
  { q: "How can I track my order?", a: "After placing an order, you'll receive a confirmation email with a tracking link. You can also contact support with your order ID." },
  { q: "Do you offer free shipping?", a: "Yes! Orders above ₦50,000 qualify for free nationwide shipping." },
  { q: "Are products covered by warranty?", a: "Most electronics come with a manufacturer warranty. Check the product page for specific warranty details." },
  { q: "How do I contact support?", a: "Reach us via email at hello@novamart.ng, WhatsApp at +234 801 234 5678, or the Contact page form." },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <div className="page faq-page">
      <div className="page-header">
        <h1>Frequently Asked Questions</h1>
        <p>Quick answers to common questions</p>
      </div>
      <div className="faq-list">
        {faqs.map((item, i) => (
          <div key={i} className={`faq-item ${open === i ? "open" : ""}`}>
            <button
              className="faq-question"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
            >
              {item.q}
              <span className="faq-icon">{open === i ? "−" : "+"}</span>
            </button>
            {open === i && <div className="faq-answer">{item.a}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
