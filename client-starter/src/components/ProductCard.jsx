import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../features/auth/useAuth";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { user } = useAuth();
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const navigate = useNavigate();

  const isWishlisted = wishlist.some((item) => item._id === product._id);

  const handleWishlistClick = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
      return;
    }
    await toggleWishlist(product._id);
  };

  // ডিফল্ট প্রথম সাইজ ও কালার নিয়ে কার্টে যোগ করার হেল্পার
  const addDefaultItemToCart = () => {
    const defaultSize = product.sizes?.[0] || "";
    const defaultColor = product.colors?.[0] || "";
    addToCart(product, 1, defaultSize, defaultColor);
  };

  const handleAddToCartClick = (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
      return;
    }
    addDefaultItemToCart();
    alert("Product added to cart!");
  };

  const handleBuyNowClick = (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
      return;
    }
    addDefaultItemToCart();
    navigate("/checkout");
  };

  const displayPrice = product.discountPrice > 0 ? product.discountPrice : product.price;

  return (
    <div className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col">
      {/* Product Image & Wishlist Button */}
      <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
        <Link to={`/product/${product._id}`} className="block w-full h-full overflow-hidden">
          <img
            src={product.images?.[0] || "https://placeholder.com"}
            alt={product.name}
            className="w-full h-full object-cover transform transition-transform duration-500 ease-out group-hover:scale-115"
          />
        </Link>

        {/* Discount Badge */}
        {product.discountPrice > 0 && (
          <span className="absolute top-3 left-3 bg-rose-600 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full z-10">
            Sale
          </span>
        )}

        {/* Favourite / Wishlist Icon */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-full shadow-sm transition z-10"
          title={user ? "Add to Favourite" : "Login to add Favourite"}
        >
          <svg
            className={`w-5 h-5 ${isWishlisted ? "text-rose-600 fill-rose-600" : "text-gray-600"}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>

      {/* Product Info */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-amber-700 font-semibold mb-1">
            {product.subCategory || product.mainCategory}
          </p>
          <Link to={`/product/${product._id}`}>
            <h3 className="text-sm font-semibold text-gray-800 hover:text-rose-800 line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Price */}
          <div className="mt-2 flex items-center gap-2">
            <span className="text-base font-bold text-rose-900">৳{displayPrice}</span>
            {product.discountPrice > 0 && (
              <span className="text-xs text-gray-400 line-through">৳{product.price}</span>
            )}
          </div>
        </div>

        {/* Add to Cart & Buy Now Buttons */}
        {product.stock === 0 ? (
          <button
            disabled
            className="mt-4 w-full py-2 px-3 rounded-lg text-xs font-semibold bg-gray-200 text-gray-500 cursor-not-allowed"
          >
            Out of Stock
          </button>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              onClick={handleAddToCartClick}
              className="w-full py-2 px-2 rounded-lg text-[11px] sm:text-xs font-semibold border border-rose-950 text-rose-950 hover:bg-rose-50 transition cursor-pointer"
            >
              Add to Cart
            </button>
            <button
              onClick={handleBuyNowClick}
              className="w-full py-2 px-2 rounded-lg text-[11px] sm:text-xs font-semibold bg-rose-950 text-white hover:bg-rose-800 transition cursor-pointer"
            >
              Buy Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
