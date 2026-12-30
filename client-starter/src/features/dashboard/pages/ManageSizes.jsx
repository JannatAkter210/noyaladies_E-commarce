import { useEffect, useState } from "react";
import api, { errorMessage } from "../../../api/axios";
import Loader from "../../../components/ui/Loader";

const ManageSizes = () => {
  const [sizes, setSizes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newSize, setNewSize] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const fetchSizes = async () => {
    try {
      const res = await api.get("/sizes");
      setSizes(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSizes();
  }, []);

  const handleAddSize = async (e) => {
    e.preventDefault();
    if (!newSize.trim()) return;
    try {
      await api.post("/sizes", { name: newSize.trim() });
      setNewSize("");
      fetchSizes();
    } catch (err) {
      alert(errorMessage(err));
    }
  };

  const handleToggleStatus = async (size) => {
    try {
      const nextStatus = size.status === "Active" ? "Inactive" : "Active";
      await api.patch(`/sizes/${size._id}`, { status: nextStatus });
      fetchSizes();
    } catch (err) {
      alert(errorMessage(err));
    }
  };

  const handleSaveEdit = async (id) => {
    if (!editValue.trim()) return;
    try {
      await api.patch(`/sizes/${id}`, { name: editValue.trim() });
      setEditingId(null);
      fetchSizes();
    } catch (err) {
      alert(errorMessage(err));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this size?")) return;
    try {
      await api.delete(`/sizes/${id}`);
      fetchSizes();
    } catch (err) {
      alert(errorMessage(err));
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Add New Size Card */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-xl font-serif font-bold text-gray-900">Manage Sizes</h2>
          <p className="text-xs text-gray-500">Add or manage clothing & pant sizes (e.g. M, L, XL, 32, 34)</p>
        </div>

        <form onSubmit={handleAddSize} className="flex gap-2 w-full sm:w-auto">
          <input
            type="text"
            value={newSize}
            onChange={(e) => setNewSize(e.target.value)}
            placeholder="e.g. XXL or 38"
            className="border border-gray-300 rounded-xl px-4 py-2 text-sm outline-none focus:border-rose-800"
          />
          <button
            type="submit"
            className="bg-rose-900 hover:bg-rose-800 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition"
          >
            + Add Size
          </button>
        </form>
      </div>

      {/* Sizes Table (স্ক্রিনশটের মতো Active ব্যাজ ও Action বাটনসহ) */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 text-xs uppercase">
            <tr>
              <th className="py-3.5 px-5">#</th>
              <th className="py-3.5 px-4">Size Name</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sizes.map((s, index) => (
              <tr key={s._id} className="hover:bg-gray-50/70">
                <td className="py-3 px-5 text-gray-500">{index + 1}</td>
                <td className="py-3 px-4 font-bold text-gray-900">
                  {editingId === s._id ? (
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      className="border rounded px-2 py-1 text-sm w-28"
                    />
                  ) : (
                    s.name
                  )}
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold ${
                      s.status === "Active"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {s.status}
                  </span>
                </td>
                <td className="py-3 px-5 text-right space-x-1.5">
                  {/* Toggle Active/Inactive Button */}
                  <button
                    onClick={() => handleToggleStatus(s)}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-2.5 py-1.5 rounded text-xs"
                    title="Toggle Active/Inactive"
                  >
                    {s.status === "Active" ? "👎" : "👍"}
                  </button>

                  {/* Edit / Save Button */}
                  {editingId === s._id ? (
                    <button
                      onClick={() => handleSaveEdit(s._id)}
                      className="bg-emerald-600 text-white px-2.5 py-1.5 rounded text-xs font-semibold"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setEditingId(s._id);
                        setEditValue(s.name);
                      }}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 py-1.5 rounded text-xs"
                      title="Edit Size"
                    >
                      ✎
                    </button>
                  )}

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDelete(s._id)}
                    className="bg-rose-500 hover:bg-rose-600 text-white px-2.5 py-1.5 rounded text-xs"
                    title="Delete Size"
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageSizes;
