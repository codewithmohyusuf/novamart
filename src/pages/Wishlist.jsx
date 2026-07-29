import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const { wishlist } = useStore();

  if (wishlist.length === 0) {
    return (
      <div className="page empty-state">
        <div className="empty-icon">💜</div>
        <h2>Your wishlist is empty</h2>
        <p>Save products you love by tapping the heart icon.</p>
        <Link to="/shop" className="btn-primary">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Wishlist</h1>
        <p>{wishlist.length} saved item{wishlist.length !== 1 ? "s" : ""}</p>
      </div>
      <div className="product-grid">
        {wishlist.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
