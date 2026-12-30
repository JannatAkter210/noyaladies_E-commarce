import { Link } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import ProductCard from "../../../components/ProductCard";

const MyWishlist = () => {
  const { wishlist } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">
            My Saved Favourites ({wishlist.length})
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Items you loved from NoyaLadies
          </p>
        </div>
        <Link
          to="/shop"
          className="text-xs font-semibold text-rose-900 hover:underline"
        >
          Continue Shopping →
        </Link>
      </div>

      {wishlist.length === 0 ? (
        <div className="bg-white p-16 rounded-2xl text-center border border-gray-100 shadow-sm space-y-4">
          <div className="text-4xl">🤍</div>
          <h3 className="text-lg font-serif font-bold text-gray-800">
            Your wishlist is empty
          </h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            Tap the heart icon on any clothing or cosmetic item to save it here for later.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-rose-900 text-white px-6 py-2.5 rounded-full text-xs font-semibold hover:bg-rose-800 transition"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {wishlist.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyWishlist;
