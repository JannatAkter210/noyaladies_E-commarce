import { Link } from "react-router-dom";
import { useCart } from "../../../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, totalAmount } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-serif font-bold text-gray-800 mb-3">
          Your Shopping Cart is Empty
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Looks like you haven't added any clothing or beauty items yet.
        </p>
        <Link
          to="/shop"
          className="bg-rose-900 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-rose-800 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-8">
        Shopping Cart ({cart.length} items)
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item, index) => {
            const unitPrice = item.discountPrice > 0 ? item.discountPrice : item.price;
            return (
              <div
                key={`${item._id}-${index}`}
                className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-100 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.images?.[0] || "https://placeholder.com"}
                    alt={item.name}
                    className="w-20 h-24 object-cover rounded-lg bg-gray-100"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm md:text-base">
                      {item.name}
                    </h3>
                    <div className="text-xs text-gray-500 mt-1 space-x-2">
                      {item.selectedSize && <span>Size: <b>{item.selectedSize}</b></span>}
                      {item.selectedColor && <span>Color/Shade: <b>{item.selectedColor}</b></span>}
                    </div>
                    <p className="text-sm font-bold text-rose-900 mt-1">
                      ৳{unitPrice} × {item.quantity} = ৳{unitPrice * item.quantity}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(index)}
                  className="text-xs text-red-600 hover:underline font-medium px-2 py-1"
                >
                  Remove
                </button>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-fit space-y-4">
          <h2 className="text-lg font-bold text-gray-900 border-b pb-3">Order Summary</h2>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Subtotal</span>
            <span className="font-semibold text-gray-900">৳{totalAmount}</span>
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            <span>Delivery Charge</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="border-t pt-3 flex justify-between text-base font-bold text-gray-900">
            <span>Total</span>
            <span className="text-rose-900">৳{totalAmount}</span>
          </div>

          <Link
            to="/checkout"
            className="block w-full text-center bg-rose-900 hover:bg-rose-800 text-white font-semibold py-3 rounded-lg text-sm transition"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
