import { useEffect, useState } from "react";
import api, { errorMessage } from "../../../api/axios";
import Loader from "../../../components/ui/Loader";

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await api.patch(`/orders/${orderId}/status`, { status: newStatus });
      fetchOrders();
    } catch (err) {
      alert(errorMessage(err));
    }
  };

  if (loading) return <Loader />;

  const filteredOrders =
    statusFilter === "All"
      ? orders
      : orders.filter((o) => o.status === statusFilter);

  const statusTabs = ["All", "Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"];

  return (
    <div className="space-y-6">
      {/* Header & Filter Tabs */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900">
            Customer Orders ({filteredOrders.length})
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Track deliveries, confirm pending orders, and monitor cancellations
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {statusTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                statusFilter === tab
                  ? "bg-rose-900 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="p-12 text-center text-gray-500 text-sm">
            No orders found under "{statusFilter}".
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-4 px-5">Order & Date</th>
                  <th className="py-4 px-4">Customer Info</th>
                  <th className="py-4 px-4">Items Ordered</th>
                  <th className="py-4 px-4">Total</th>
                  <th className="py-4 px-5">Order Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50/70 align-top">
                    <td className="py-4 px-5">
                      <span className="font-mono text-xs font-bold text-gray-800">
                        #{order._id.slice(-6).toUpperCase()}
                      </span>
                      <p className="text-[11px] text-gray-400 mt-1">
                        {new Date(order.createdAt).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-semibold text-gray-900">{order.customerName}</p>
                      <p className="text-xs text-rose-800 font-medium">{order.phone}</p>
                      <p className="text-xs text-gray-500 mt-1 max-w-xs">
                        {order.address} <span className="font-semibold">({order.deliveryZone})</span>
                      </p>
                    </td>
                    <td className="py-4 px-4 text-xs space-y-1">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="bg-gray-50 px-2.5 py-1 rounded border border-gray-100">
                          <span className="font-medium text-gray-800">{item.name}</span> × {item.quantity}
                          {item.selectedSize && <span className="text-rose-700 ml-1">[{item.selectedSize}]</span>}
                          {item.selectedColor && <span className="text-amber-700 ml-1">({item.selectedColor})</span>}
                        </div>
                      ))}
                    </td>
                    <td className="py-4 px-4 font-bold text-rose-900">
                      ৳{order.totalAmount}
                    </td>
                    <td className="py-4 px-5">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold border outline-none cursor-pointer ${
                          order.status === "Delivered"
                            ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                            : order.status === "Cancelled"
                            ? "bg-rose-50 text-rose-800 border-rose-200"
                            : order.status === "Shipped"
                            ? "bg-blue-50 text-blue-800 border-blue-200"
                            : "bg-amber-50 text-amber-800 border-amber-200"
                        }`}
                      >
                        <option value="Pending">⏳ Pending</option>
                        <option value="Confirmed">👍 Confirmed</option>
                        <option value="Shipped">🚚 Shipped</option>
                        <option value="Delivered">✅ Delivered</option>
                        <option value="Cancelled">❌ Cancelled</option>
                      </select>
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

export default ManageOrders;
