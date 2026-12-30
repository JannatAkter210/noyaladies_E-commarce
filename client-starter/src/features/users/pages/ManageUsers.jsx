import { useEffect, useState } from "react";
import api, { errorMessage } from "../../../api/axios";
import Loader from "../../../components/ui/Loader";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await api.patch(`/users/${userId}/role`, { role: newRole });
      alert(`✅ User role updated to ${newRole.toUpperCase()}!`);
      fetchUsers();
    } catch (err) {
      alert(errorMessage(err));
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-serif font-bold text-gray-900 mb-6">
        Manage Staff & Users ({users.length})
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b text-gray-500 text-xs uppercase">
              <th className="py-3 px-2">Name</th>
              <th className="py-3 px-2">Email</th>
              <th className="py-3 px-2">Current Role</th>
              <th className="py-3 px-2">Change Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-2 font-medium text-gray-900">{u.name}</td>
                <td className="py-3 px-2 text-gray-600">{u.email}</td>
                <td className="py-3 px-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                      u.role === "admin"
                        ? "bg-rose-100 text-rose-800"
                        : u.role === "salesman"
                        ? "bg-amber-100 text-amber-800"
                        : u.role === "editor"
                        ? "bg-purple-100 text-purple-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="py-3 px-2">
                  <select
                    value={u.role}
                    onChange={(e) => handleRoleChange(u._id, e.target.value)}
                    className="border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none"
                  >
                    <option value="user">User (Customer)</option>
                    <option value="salesman">Salesman</option>
                    <option value="editor">Editor</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
