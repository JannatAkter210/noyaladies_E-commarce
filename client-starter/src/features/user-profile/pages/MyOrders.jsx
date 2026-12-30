import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errorMessage } from "../../../api/axios";
import Loader from "../../../components/ui/Loader";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyOrders = async () => {
    try {
      const res = await api.get("/orders/my-orders");
      setOrders(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;
    try {
      await api.patch(`/orders/${orderId}/cancel`);
      fetchMyOrders();
    } catch (err) {
      alert(errorMessage(err));
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">
          My Orders ({orders.length})
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Track your parcel status or manage pending orders
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white p-16 rounded-2xl text-center border border-gray-100 shadow-sm space-y-4">
          <div className="text-4xl">📦</div>
          <h3 className="text-lg font-serif font-bold text-gray-800">No orders yet</h3>
          <p className="text-xs text-gray-500">
            Once you place an order, you can track its delivery progress here.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-rose-900 text-white px-6 py-2.5 rounded-full text-xs font-semibold hover:bg-rose-800 transition"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4"
            >
              {/* Top Row */}
              <div className="flex flex-wrap justify-between items-center border-b border-gray-100 pb-3 gap-2">
                <div>
                  <span className="font-mono text-xs font-bold text-gray-800">
                    Order #{order._id.slice(-6).toUpperCase()}
                  </span>
                  <p className="text-[11px] text-gray-400">
                    Placed on {new Date(order.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      order.status === "Delivered"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : order.status === "Cancelled"
                        ? "bg-rose-50 text-rose-700 border border-rose-200"
                        : "bg-amber-50 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {order.status}
                  </span>

                  {order.status === "Pending" && (
                    <button
                      onClick={() => handleCancelOrder(order._id)}
                      className="text-xs bg-red-50 hover:bg-red-600 text-red-600 hover:text-white px-3 py-1 rounded-lg font-semibold transition"
                    >
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>

              {/* Items */}
              <div className="space-y-2 text-sm">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-gray-700">
                    <span>
                      {item.name} × <b>{item.quantity}</b>
                      {item.selectedSize && <span className="text-xs text-rose-800 ml-1.5">[{item.selectedSize}]</span>}
                      {item.selectedColor && <span className="text-xs text-amber-700 ml-1">({item.selectedColor})</span>}
                    </span>
                    <span className="font-medium">৳{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="border-t border-gray-100 pt-3 flex flex-wrap justify-between items-center text-xs text-gray-500">
                <span>📍 {order.address} ({order.deliveryZone})</span>
                <span className="text-base font-bold text-rose-900">
                  Total: ৳{order.totalAmount}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
