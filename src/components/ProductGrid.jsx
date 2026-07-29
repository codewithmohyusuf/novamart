import ProductCard from "./ProductCard";

function ProductSkeleton() {
  return (
    <div className="product-card skeleton">
      <div className="skeleton-image" />
      <div className="skeleton-body">
        <div className="skeleton-line short" />
        <div className="skeleton-line" />
        <div className="skeleton-line medium" />
        <div className="skeleton-line short" />
      </div>
    </div>
  );
}

export default function ProductGrid({
  products,
  loading,
  onAddToCart,
  onQuickView,
  favourites,
  onToggleFavourite,
}) {
  if (loading) {
    return (
      <section className="products" id="products">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {[...Array(8)].map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section className="products" id="products">
        <h2>Featured Products</h2>
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No products found</h3>
          <p>Try adjusting your search or filter to find what you&apos;re looking for.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="products" id="products">
      <h2>Featured Products</h2>
      <p className="products-count">
        Showing {products.length} product{products.length !== 1 ? "s" : ""}
      </p>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onQuickView={onQuickView}
            isFavourite={favourites.includes(product.id)}
            onToggleFavourite={onToggleFavourite}
          />
        ))}
      </div>
    </section>
  );
}
