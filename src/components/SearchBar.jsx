import { IconSearch, IconX } from "./Icons";

export default function SearchBar({ search, setSearch }) {
  return (
    <section className="search-section">
      <div className="search-wrapper">
        <IconSearch className="search-icon" />
        <input
          type="search"
          className="search-input"
          placeholder="Search by name, category or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search products"
        />
        {search && (
          <button
            className="search-clear"
            onClick={() => setSearch("")}
            aria-label="Clear search"
          >
            <IconX />
          </button>
        )}
      </div>
    </section>
  );
}
