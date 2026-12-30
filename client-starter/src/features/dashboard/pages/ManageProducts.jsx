import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errorMessage } from "../../../api/axios";
import Loader from "../../../components/ui/Loader";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterCat, setFilterCat] = useState("All");

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      alert(errorMessage(err));
    }
  };

  if (loading) return <Loader />;

  const filteredProducts =
    filterCat === "All"
      ? products
      : products.filter((p) => p.mainCategory === filterCat);

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900">
            Manage Products ({filteredProducts.length})
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            View, filter, and manage your Ladies, Gents & Cosmetics inventory
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            className="border border-gray-300 rounded-xl px-3 py-2 text-xs font-medium text-gray-700 outline-none focus:border-rose-800"
          >
            <option value="All">All Categories</option>
            <option value="Ladies Clothing">Ladies Clothing</option>
            <option value="Gents Clothing">Gents Clothing</option>
            <option value="Ladies Cosmetics">Ladies Cosmetics</option>
          </select>

          <Link
            to="/dashboard/add-product"
            className="bg-rose-900 hover:bg-rose-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition shadow-sm"
          >
            + Add Product
          </Link>
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center text-gray-500 text-sm">
            No products found in this category.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-4 px-5">Product</th>
                  <th className="py-4 px-4">Category</th>
                  <th className="py-4 px-4">Price</th>
                  <th className="py-4 px-4">Variants / Info</th>
                  <th className="py-4 px-4">Stock</th>
                  <th className="py-4 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredProducts.map((p) => (
                  <tr key={p._id} className="hover:bg-rose-50/30 transition">
                    <td className="py-3.5 px-5 flex items-center gap-3">
                      <img
                        src={p.images?.[0]}
                        alt={p.name}
                        className="w-12 h-14 object-cover rounded-lg border border-gray-200"
                      />
                      <div>
                        <p className="font-semibold text-gray-900">{p.name}</p>
                        <p className="text-xs text-gray-400">{p.subCategory}</p>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                        {p.mainCategory}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {p.discountPrice > 0 ? (
                        <div>
                          <span className="font-bold text-rose-900">৳{p.discountPrice}</span>
                          <span className="text-xs text-gray-400 line-through ml-1.5">৳{p.price}</span>
                        </div>
                      ) : (
                        <span className="font-bold text-gray-900">৳{p.price}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-gray-600">
                      {p.sizes?.length > 0 && <p>Sizes: {p.sizes.join(", ")}</p>}
                      {p.colors?.length > 0 && <p>Colors: {p.colors.join(", ")}</p>}
                      {p.weightOrVolume && <p>Vol: {p.weightOrVolume}</p>}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          p.stock > 5
                            ? "bg-emerald-50 text-emerald-700"
                            : p.stock > 0
                            ? "bg-orange-50 text-orange-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageProducts;
