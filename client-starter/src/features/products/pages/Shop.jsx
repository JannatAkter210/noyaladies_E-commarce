import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../../../api/axios";
import ProductCard from "../../../components/ProductCard";
import Loader from "../../../components/ui/Loader";

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const activeCategory = searchParams.get("category") || "All";

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        if (activeCategory !== "All") params.mainCategory = activeCategory;
        if (searchTerm) params.search = searchTerm;

        const res = await api.get("/products", { params });
        setProducts(res.data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [activeCategory, searchTerm]);

  const sortedProducts = [...products].sort((a, b) => {
    const priceA = a.discountPrice > 0 ? a.discountPrice : a.price;
    const priceB = b.discountPrice > 0 ? b.discountPrice : b.price;
    if (sortBy === "low-high") return priceA - priceB;
    if (sortBy === "high-low") return priceB - priceA;
    return 0;
  });

  const categories = ["All", "Ladies Clothing", "Gents Clothing", "Ladies Cosmetics"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Banner */}
      <div className="bg-rose-950 text-white rounded-2xl p-8 mb-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
            NoyaLadies Store
          </span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold mt-1">
            {activeCategory === "All" ? "Explore All Collections" : activeCategory}
          </h1>
          <p className="text-xs text-rose-200 mt-2">
            Showing {sortedProducts.length} handpicked items
          </p>
        </div>

        {/* Search Input */}
        <div className="w-full md:w-80">
          <input
            type="text"
            placeholder="Search saree, panjabi, lipstick..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white text-gray-900 rounded-full px-5 py-2.5 text-sm outline-none shadow-sm"
          />
        </div>
      </div>

      {/* Category Filter & Sort Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSearchParams(cat === "All" ? {} : { category: cat })}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                activeCategory === cat
                  ? "bg-rose-900 text-white shadow-sm"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-rose-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-white border border-gray-200 rounded-full px-4 py-2 text-xs font-semibold text-gray-700 outline-none"
        >
          <option value="newest">Sort by: Latest</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      {/* Products Grid */}
      {loading ? (
        <Loader />
      ) : sortedProducts.length === 0 ? (
        <div className="bg-white p-16 rounded-2xl text-center border border-gray-100">
          <p className="text-gray-500 text-sm">No products match your filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {sortedProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;
