import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import { useAuth } from "../../auth/useAuth";
import api, { errorMessage } from "../../../api/axios";

const Checkout = () => {
  const { cart, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState(user?.name || "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryZone, setDeliveryZone] = useState("Inside Dhaka");
  const [loading, setLoading] = useState(false);

  const deliveryCharge = deliveryZone === "Inside Dhaka" ? 60 : 120;
  const grandTotal = totalAmount + deliveryCharge;

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setLoading(true);
    try {
      const orderPayload = {
        customerName,
        phone,
        address,
        deliveryZone,
        deliveryCharge,
        items: cart.map((item) => ({
          product: item._id,
          name: item.name,
          price: item.discountPrice > 0 ? item.discountPrice : item.price,
          quantity: item.quantity,
          selectedSize: item.selectedSize,
          selectedColor: item.selectedColor,
        })),
        totalAmount: grandTotal,
      };

      await api.post("/orders", orderPayload);
      clearCart();
      alert("🎉 Order placed successfully! Thank you for shopping with us.");
      navigate("/my-orders");
    } catch (err) {
      alert(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-8">
        Checkout (Cash on Delivery)
      </h1>

      <form onSubmit={handleOrderSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Delivery Info */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-gray-800 border-b pb-2">Delivery Details</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
            <input
              type="tel"
              required
              placeholder="01XXXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Area *</label>
            <select
              value={deliveryZone}
              onChange={(e) => setDeliveryZone(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
            >
              <option value="Inside Dhaka">Inside Dhaka (৳60)</option>
              <option value="Outside Dhaka">Outside Dhaka (৳120)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Address *</label>
            <textarea
              rows="3"
              required
              placeholder="House, Road, Area, District..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
            />
          </div>
        </div>

        {/* Summary & Confirm */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-fit space-y-4">
          <h2 className="text-lg font-bold text-gray-800 border-b pb-2">Your Order</h2>
          <div className="space-y-2 max-h-48 overflow-y-auto text-sm">
            {cart.map((item, idx) => (
              <div key={idx} className="flex justify-between text-gray-600">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>
                  ৳{(item.discountPrice > 0 ? item.discountPrice : item.price) * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t pt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>৳{totalAmount}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Charge ({deliveryZone})</span>
              <span>৳{deliveryCharge}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-rose-900 pt-2 border-t">
              <span>Grand Total</span>
              <span>৳{grandTotal}</span>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg text-xs text-amber-900">
            💵 Payment Method: <b>Cash on Delivery</b> (Pay when you receive the product)
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-rose-900 hover:bg-rose-800 text-white font-semibold py-3 rounded-lg text-sm transition"
          >
            {loading ? "Placing Order..." : `Confirm Order (৳${grandTotal})`}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
