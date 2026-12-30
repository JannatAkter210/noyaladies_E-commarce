import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import { useCart } from "../../../context/CartContext";
import Loader from "../../../components/ui/Loader";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlist } = useCart();

  const [product, setProduct] = useState(null);
  const [colorList, setColorList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const [prodRes, colorRes] = await Promise.all([
          api.get(`/products/${id}`),
          api.get("/colors"),
        ]);
        const item = prodRes.data.data;
        setProduct(item);
        setColorList(colorRes.data.data || []);

        if (item.sizes?.length > 0) setSelectedSize(item.sizes[0]);
        if (item.colors?.length > 0) setSelectedColor(item.colors[0]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const getHexForColor = (colorName) => {
    const found = colorList.find(
      (c) => c.name.toLowerCase() === colorName.toLowerCase()
    );
    return found ? found.hexCode : "#be123c";
  };

  if (loading) return <Loader />;
  if (!product) return <div className="text-center py-20">Product not found.</div>;

  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
  const finalPrice = hasDiscount ? product.discountPrice : product.price;
  const wishlisted = Array.isArray(wishlist) && wishlist.some((w) => (w._id || w) === product._id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  const handleBuyNow = () => {
    if (addToCart(product, quantity, selectedSize, selectedColor)) {
      navigate("/checkout");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm border border-pink-100 p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Product Image */}
        <div className="bg-pink-50/50 rounded-xl overflow-hidden aspect-[4/5] border border-pink-100">
          <img
            src={product.images?.[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Details & Controls */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-800">
              <span>{product.mainCategory}</span>
              <span>•</span>
              <span>{product.subCategory}</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-rose-900">৳{finalPrice}</span>
              {hasDiscount && (
                <span className="text-base text-gray-400 line-through">৳{product.price}</span>
              )}
              {product.weightOrVolume && (
                <span className="text-xs bg-pink-50 text-rose-900 px-2.5 py-1 rounded-full font-medium border border-pink-100">
                  {product.weightOrVolume}
                </span>
              )}
            </div>

            {/* Stock Indicator */}
            <p className="text-xs font-medium">
              Availability:{" "}
              {product.stock > 0 ? (
                <span className="text-emerald-600 font-semibold">
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="text-rose-600 font-semibold">Out of Stock</span>
              )}
            </p>

            <p className="text-sm text-gray-600 leading-relaxed pt-2">{product.description}</p>

            {/* Size Selector */}
            {product.sizes?.length > 0 && (
              <div className="pt-2">
                <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                  Select Size: <span className="text-rose-800">{selectedSize}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-1.5 text-xs font-semibold rounded-lg border transition ${
                        selectedSize === sz
                          ? "bg-rose-900 text-white border-rose-900"
                          : "bg-white text-gray-700 border-gray-300 hover:border-rose-700"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color / Shade Selector with Color Dots */}
            {product.colors?.length > 0 && (
              <div className="pt-2">
                <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                  {product.mainCategory === "Ladies Cosmetics" ? "Select Shade" : "Select Color"}:{" "}
                  <span className="text-rose-800">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((clr) => (
                    <button
                      key={clr}
                      type="button"
                      onClick={() => setSelectedColor(clr)}
                      className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-full border transition ${
                        selectedColor === clr
                          ? "bg-rose-900 text-white border-rose-900 shadow-sm"
                          : "bg-white text-gray-700 border-gray-300 hover:border-rose-700"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/70 shadow-inner"
                        style={{ backgroundColor: getHexForColor(clr) }}
                      ></span>
                      <span>{clr}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="pt-2">
              <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                Quantity
              </label>
              <div className="inline-flex items-center border border-gray-300 rounded-lg">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-1.5 text-gray-700 font-bold"
                >
                  −
                </button>
                <span className="px-4 py-1.5 text-sm font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock || 1, q + 1))}
                  className="px-3.5 py-1.5 text-gray-700 font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-pink-100">
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="flex-1 bg-rose-900 hover:bg-rose-800 disabled:bg-gray-300 text-white font-semibold py-3 rounded-xl text-sm transition"
            >
              Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="flex-1 bg-amber-500 hover:bg-amber-400 disabled:bg-gray-200 text-neutral-950 font-semibold py-3 rounded-xl text-sm transition"
            >
              Order Now (COD)
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              className={`px-4 py-3 rounded-xl border text-sm font-semibold transition ${
                wishlisted
                  ? "bg-rose-50 border-rose-300 text-rose-700"
                  : "border-gray-300 text-gray-700 hover:bg-pink-50"
              }`}
              title="Save to Wishlist"
            >
              {wishlisted ? "❤️" : "🤍"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
