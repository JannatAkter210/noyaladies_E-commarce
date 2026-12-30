import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "../features/auth/useAuth";
import api from "../api/axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // ইউজার লগইন থাকলে লোকাল স্টোরেজ থেকে কার্ট এবং API থেকে উইশলিস্ট লোড করবে
  useEffect(() => {
    if (user) {
      const savedCart = localStorage.getItem(`cart_${user._id}`);
      if (savedCart) setCart(JSON.parse(savedCart));

      fetchWishlist();
    } else {
      setCart([]);
      setWishlist([]);
    }
  }, [user]);

  // কার্ট পরিবর্তন হলে সেভ করবে
  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_${user._id}`, JSON.stringify(cart));
    }
  }, [cart, user]);

  const fetchWishlist = async () => {
    try {
      const res = await api.get("/wishlist");
      setWishlist(res.data.data || []);
    } catch (err) {
      console.error("Failed to fetch wishlist", err);
    }
  };

  // কার্টে প্রোডাক্ট যোগ করা (লগইন না থাকলে false রিটার্ন করবে যাতে পেজ রিডাইরেক্ট হয়)
  const addToCart = (product, quantity = 1, selectedSize = "", selectedColor = "") => {
    if (!user) return false;

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item._id === product._id &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { ...product, quantity, selectedSize, selectedColor }];
    });
    return true;
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => setCart([]);

  // উইশলিস্টে যোগ/রিমুভ করা
  const toggleWishlist = async (productId) => {
    if (!user) return false;
    try {
      const res = await api.post("/wishlist/toggle", { productId });
      setWishlist(res.data.data || []);
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + (item.discountPrice > 0 ? item.discountPrice : item.price) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        clearCart,
        toggleWishlist,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
