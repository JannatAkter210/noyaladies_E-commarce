import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../features/auth/useAuth";
import { useCart } from "../context/CartContext";
import api from "../api/axios";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart, wishlist } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const notifRef = useRef(null);
  const userMenuRef = useRef(null);
  const categoryRef = useRef(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const hasDashboardAccess = user && ["admin", "salesman", "editor"].includes(user.role);

  useEffect(() => {
    setNotifOpen(false);
    setUserMenuOpen(false);
    setCategoryOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
      if (categoryRef.current && !categoryRef.current.contains(event.target)) {
        setCategoryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      document.body.style.backgroundColor = "#14080e";
      document.body.style.color = "#fce7f3";
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.body.style.backgroundColor = "#fff5f7";
      document.body.style.color = "#1f1218";
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    const loadNotifications = async () => {
      if (user && ["admin", "salesman"].includes(user.role)) {
        try {
          const res = await api.get("/orders");
          const pending = (res.data.data || []).filter((o) => o.status === "Pending");
          setUnreadCount(pending.length);
          setNotifications(
            pending.length > 0
              ? pending.slice(0, 5).map((o) => ({
                  id: o._id,
                  title: `🛍️ New Order from ${o.customerName}`,
                  desc: `Amount: ৳${o.totalAmount} (${o.deliveryZone}) — Click to manage`,
                  link: "/dashboard/manage-orders",
                  time: new Date(o.createdAt).toLocaleDateString("en-BD"),
                }))
              : [{ id: "no-pending", title: "✅ All Orders Caught Up!", desc: "No new pending orders right now.", link: "/dashboard/manage-orders", time: "Updated" }]
          );
        } catch {
          setNotifications([]);
        }
        return;
      }

      const basePromo = [
        { id: "promo-1", title: "🎉 Welcome to NoyaLadies!", desc: "Nationwide Cash on Delivery on Ladies, Gents & Cosmetics.", link: "/shop", time: "Offer" },
        { id: "promo-2", title: "🚚 Delivery Info", desc: "Inside Dhaka ৳60 (24-48h) & Outside Dhaka ৳120.", link: "/shop", time: "Info" },
      ];

      if (user && user.role === "user") {
        try {
          const res = await api.get("/orders/my-orders");
          const activeOrder = (res.data.data || []).find((o) => o.status !== "Delivered" && o.status !== "Cancelled");
          if (activeOrder) {
            setUnreadCount(1);
            setNotifications([
              { id: activeOrder._id, title: `📦 Order Status: ${activeOrder.status}`, desc: `Your order of ৳${activeOrder.totalAmount} is currently ${activeOrder.status}.`, link: "/my-orders", time: "Order Update" },
              ...basePromo,
            ]);
            return;
          }
        } catch {}
      }
      setUnreadCount(0);
      setNotifications(basePromo);
    };
    loadNotifications();
  }, [user, location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/shop?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/shop");
    }
    setMobileMenuOpen(false);
  };

  const categoryItems = [
    { name: "All Products", path: "/shop" },
    { name: "Ladies", path: "/shop?category=Ladies Clothing" },
    { name: "Gents", path: "/shop?category=Gents Clothing" },
    { name: "Cosmetics", path: "/shop?category=Ladies Cosmetics" },
  ];

  return (
    <header className="sticky top-3 z-50 px-3 sm:px-6 lg:px-8">
      <div className={`max-w-7xl mx-auto rounded-2xl shadow-md border transition-colors duration-300 ${darkMode ? "bg-[#220d17]/95 border-rose-900/40 text-pink-50" : "bg-white/95 border-pink-100 text-gray-800"} backdrop-blur-md`}>
        <div className="px-4 sm:px-7 h-16 flex justify-between items-center gap-3">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center shrink-0 group" title="Go to Home">
            <img
              src="/images/noya-ladies-logo.png.jpeg"
              alt="Noya Ladies"
              className="h-10 sm:h-12 w-auto object-contain rounded-lg group-hover:scale-105 transition duration-300"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 shrink-0">
            <div className="relative" ref={categoryRef}>
              <button
                onClick={() => setCategoryOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 text-sm font-medium transition cursor-pointer ${
                  darkMode ? "text-pink-100 hover:text-pink-400" : "text-gray-700 hover:text-pink-700"
                }`}
              >
                <span>Category</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${categoryOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {categoryOpen && (
                <div
                  className={`absolute left-0 mt-3 w-48 rounded-2xl shadow-xl border p-2 z-50 flex flex-col space-y-1 ${
                    darkMode
                      ? "bg-[#2a101d] border-rose-800/50 text-pink-50"
                      : "bg-white border-pink-100 text-gray-800"
                  }`}
                >
                  {categoryItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setCategoryOpen(false)}
                      className={`block px-3.5 py-2.5 rounded-xl text-xs font-medium transition ${
                        darkMode
                          ? "hover:bg-rose-900/50 hover:text-pink-300"
                          : "hover:bg-pink-50 hover:text-pink-700"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/my-orders"
              className={`text-sm font-medium transition ${
                darkMode ? "text-pink-100 hover:text-pink-400" : "text-gray-700 hover:text-pink-700"
              }`}
            >
              Track Order
            </NavLink>
          </nav>

          {/* Search Box + Search Icon (Desktop & Tablet) */}
          <form
            onSubmit={handleSearch}
            className={`hidden sm:flex items-center flex-1 max-w-xs md:max-w-sm rounded-full px-3.5 py-1.5 border transition ${
              darkMode
                ? "bg-[#16070e] border-rose-800/60 focus-within:border-pink-400 text-pink-50"
                : "bg-pink-50/70 border-pink-200 focus-within:border-pink-500 text-gray-800"
            }`}
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent text-xs sm:text-sm outline-none placeholder:text-gray-400"
            />
            <button
              type="submit"
              className={`p-1 rounded-full transition ${
                darkMode ? "text-pink-300 hover:text-white" : "text-gray-600 hover:text-pink-700"
              }`}
              title="Search"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </form>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-1 sm:space-x-2 shrink-0">
            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full transition ${
                darkMode ? "hover:bg-rose-900/50 text-amber-300" : "hover:bg-pink-50 text-gray-700"
              }`}
              title={darkMode ? "Switch to Pink Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>

            {/* Notification Bell Icon */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setNotifOpen((prev) => !prev)}
                className={`relative p-2 rounded-full transition ${
                  darkMode ? "hover:bg-rose-900/50 text-pink-100" : "hover:bg-pink-50 text-gray-700"
                }`}
                title="Notifications"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
                {unreadCount > 0 ? (
                  <span className="absolute top-1 right-1 bg-rose-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                ) : (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-pink-500 rounded-full"></span>
                )}
              </button>

              {notifOpen && (
                <div
                  className={`absolute right-0 mt-3 w-80 rounded-2xl shadow-xl border p-4 z-50 ${
                    darkMode
                      ? "bg-[#2a101d] border-rose-800/50 text-pink-50"
                      : "bg-white border-pink-100 text-gray-800"
                  }`}
                >
                  <div className="flex justify-between items-center border-b border-pink-200/20 pb-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-pink-500">
                      {user && ["admin", "salesman"].includes(user.role)
                        ? "Order Alerts"
                        : "Updates & Offers"}
                    </span>
                    <button
                      onClick={() => setNotifOpen(false)}
                      className="text-xs text-gray-400 hover:text-pink-500"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="space-y-2.5 max-h-64 overflow-y-auto">
                    {notifications.map((n) => (
                      <Link
                        key={n.id}
                        to={n.link || "/shop"}
                        onClick={() => setNotifOpen(false)}
                        className={`block p-2 rounded-xl text-xs space-y-0.5 transition ${
                          darkMode ? "hover:bg-rose-900/40" : "hover:bg-pink-50"
                        }`}
                      >
                        <p className="font-bold text-amber-500">{n.title}</p>
                        <p className={darkMode ? "text-pink-200/80" : "text-gray-600"}>{n.desc}</p>
                        <span className="text-[10px] text-gray-400 block pt-0.5">{n.time}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Wishlist Icon */}
            <Link
              to="/wishlist"
              className={`relative p-2 rounded-full transition ${
                darkMode ? "hover:bg-rose-900/50 text-pink-100" : "hover:bg-pink-50 text-gray-700"
              }`}
              title="Wishlist"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              {user && wishlist.length > 0 && (
                <span className="absolute top-1 right-1 bg-pink-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <Link
              to="/cart"
              className={`relative p-2 rounded-full transition ${
                darkMode ? "hover:bg-rose-900/50 text-pink-100" : "hover:bg-pink-50 text-gray-700"
              }`}
              title="Shopping Cart"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {user && totalCartItems > 0 && (
                <span className="absolute top-1 right-1 bg-amber-500 text-neutral-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalCartItems}
                </span>
              )}
            </Link>

            {/* User Profile Icon (Login / Register / Panel / Logout) */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setUserMenuOpen((prev) => !prev)}
                className={`p-2 rounded-full transition ${
                  darkMode ? "hover:bg-rose-900/50 text-pink-100" : "hover:bg-pink-50 text-gray-700"
                }`}
                title={user ? user.name || "Account" : "Login / Register"}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </button>

              {userMenuOpen && (
                <div
                  className={`absolute right-0 mt-3 w-44 rounded-2xl shadow-xl border p-2 z-50 ${
                    darkMode
                      ? "bg-[#2a101d] border-rose-800/50 text-pink-50"
                      : "bg-white border-pink-100 text-gray-800"
                  }`}
                >
                  {user ? (
                    <>
                      <div className="px-3 py-2 border-b border-pink-200/20 mb-1">
                        <p className="text-xs font-bold truncate">{user.name || "User"}</p>
                        <p className="text-[10px] text-pink-500 capitalize">{user.role}</p>
                      </div>
                      {hasDashboardAccess && (
                        <Link
                          to="/dashboard"
                          onClick={() => setUserMenuOpen(false)}
                          className={`block px-3 py-2 rounded-xl text-xs font-semibold capitalize transition ${
                            darkMode ? "hover:bg-rose-900/40" : "hover:bg-pink-50"
                          }`}
                        >
                          {user.role === "admin" ? "Admin Panel" : `${user.role} Panel`}
                        </Link>
                      )}
                      <Link
                        to="/my-orders"
                        onClick={() => setUserMenuOpen(false)}
                        className={`block px-3 py-2 rounded-xl text-xs font-medium transition ${
                          darkMode ? "hover:bg-rose-900/40" : "hover:bg-pink-50"
                        }`}
                      >
                        My Orders
                      </Link>
                      <button
                        onClick={() => {
                          handleLogout();
                          setUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        onClick={() => setUserMenuOpen(false)}
                        className={`block px-3 py-2 rounded-xl text-xs font-semibold transition ${
                          darkMode ? "hover:bg-rose-900/40" : "hover:bg-pink-50"
                        }`}
                      >
                        Login
                      </Link>
                      <Link
                        to="/register"
                        onClick={() => setUserMenuOpen(false)}
                        className={`block px-3 py-2 rounded-xl text-xs font-semibold text-pink-600 transition ${
                          darkMode ? "hover:bg-rose-900/40" : "hover:bg-pink-50"
                        }`}
                      >
                        Register
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden px-5 pb-5 pt-3 border-t space-y-2 ${
              darkMode ? "border-rose-900/40" : "border-pink-100"
            }`}
          >
            {/* Mobile Search Box */}
            <form
              onSubmit={handleSearch}
              className={`flex items-center rounded-full px-3.5 py-2 border mb-2 ${
                darkMode
                  ? "bg-[#16070e] border-rose-800/60 text-pink-50"
                  : "bg-pink-50/70 border-pink-200 text-gray-800"
              }`}
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-transparent text-xs outline-none placeholder:text-gray-400"
              />
              <button
                type="submit"
                className={`p-1 rounded-full ${
                  darkMode ? "text-pink-300" : "text-gray-600"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </form>

            <p className="text-[11px] font-bold uppercase tracking-wider text-pink-500 pt-1">
              Categories
            </p>
            {categoryItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 pl-2 text-sm font-medium hover:text-pink-500"
              >
                {item.name}
              </Link>
            ))}

            <div className="pt-2 border-t border-pink-200/20">
              <Link
                to="/my-orders"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium hover:text-pink-500"
              >
                Track Order
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
