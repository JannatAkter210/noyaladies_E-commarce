import { useEffect, useState } from "react";
import api, { errorMessage } from "../../../api/axios";
import Loader from "../../../components/ui/Loader";

const ManageColors = () => {
  const [colors, setColors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [newHex, setNewHex] = useState("#be123c");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  const fetchColors = async () => {
    try {
      const res = await api.get("/colors");
      setColors(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchColors();
  }, []);

  const handleAddColor = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    try {
      await api.post("/colors", { name: newName.trim(), hexCode: newHex });
      setNewName("");
      fetchColors();
    } catch (err) {
      alert(errorMessage(err));
    }
  };

  const handleToggleStatus = async (color) => {
    try {
      const nextStatus = color.status === "Active" ? "Inactive" : "Active";
      await api.patch(`/colors/${color._id}`, { status: nextStatus });
      fetchColors();
    } catch (err) {
      alert(errorMessage(err));
    }
  };

  const handleSaveEdit = async (id) => {
    if (!editName.trim()) return;
    try {
      await api.patch(`/colors/${id}`, { name: editName.trim() });
      setEditingId(null);
      fetchColors();
    } catch (err) {
      alert(errorMessage(err));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this color?")) return;
    try {
      await api.delete(`/colors/${id}`);
      fetchColors();
    } catch (err) {
      alert(errorMessage(err));
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Add New Color Card */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-xl font-serif font-bold text-gray-900">Manage Colors & Shades</h2>
          <p className="text-xs text-gray-500">Pick a color and name for clothes & cosmetics</p>
        </div>

        <form onSubmit={handleAddColor} className="flex items-center gap-2 w-full sm:w-auto">
          <input
            type="color"
            value={newHex}
            onChange={(e) => setNewHex(e.target.value)}
            className="w-10 h-10 rounded-lg border border-gray-300 cursor-pointer p-0.5 bg-white"
            title="Pick Color"
          />
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="e.g. Emerald Green"
            className="border border-gray-300 rounded-xl px-4 py-2 text-sm outline-none focus:border-rose-800"
          />
          <button
            type="submit"
            className="bg-rose-900 hover:bg-rose-800 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition"
          >
            + Add Color
          </button>
        </form>
      </div>

      {/* Colors Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 text-xs uppercase">
            <tr>
              <th className="py-3.5 px-5">#</th>
              <th className="py-3.5 px-4">Color</th>
              <th className="py-3.5 px-4">Name</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {colors.map((c, index) => (
              <tr key={c._id} className="hover:bg-gray-50/70">
                <td className="py-3 px-5 text-gray-500">{index + 1}</td>
                <td className="py-3 px-4">
                  <span
                    className="inline-block w-6 h-6 rounded-full border border-gray-300 shadow-inner"
                    style={{ backgroundColor: c.hexCode }}
                  ></span>
                </td>
                <td className="py-3 px-4 font-bold text-gray-900">
                  {editingId === c._id ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="border rounded px-2 py-1 text-sm w-32"
                    />
                  ) : (
                    c.name
                  )}
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold ${
                      c.status === "Active"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="py-3 px-5 text-right space-x-1.5">
                  <button
                    onClick={() => handleToggleStatus(c)}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-2.5 py-1.5 rounded text-xs"
                    title="Toggle Active/Inactive"
                  >
                    {c.status === "Active" ? "👎" : "👍"}
                  </button>
                  {editingId === c._id ? (
                    <button
                      onClick={() => handleSaveEdit(c._id)}
                      className="bg-emerald-600 text-white px-2.5 py-1.5 rounded text-xs font-semibold"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setEditingId(c._id);
                        setEditName(c.name);
                      }}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 py-1.5 rounded text-xs"
                    >
                      ✎
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(c._id)}
                    className="bg-rose-500 hover:bg-rose-600 text-white px-2.5 py-1.5 rounded text-xs"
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

export default ManageColors;
