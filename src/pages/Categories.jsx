import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { categories } from "../data/products";
import products from "../data/products";

export default function Categories() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Categories</h1>
        <p>Explore our curated collections</p>
      </div>
      <div className="category-grid large">
        {categories.map((cat, i) => {
          const count = products.filter((p) => p.category === cat.name).length;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <Link
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="category-card large"
              >
                <span className="category-card-icon">{cat.icon}</span>
                <h3>{cat.name}</h3>
                <p>{cat.description}</p>
                <span className="cat-count">{count} products</span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
