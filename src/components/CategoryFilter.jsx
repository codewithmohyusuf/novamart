const categories = [
  "All",
  "Electronics",
  "Accessories",
  "Audio",
  "Wearables",
  "Fashion",
];

export default function CategoryFilter({ activeCategory, setActiveCategory }) {
  return (
    <section className="category-filter" aria-label="Filter by category">
      <div className="category-buttons" role="group">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-btn ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}
