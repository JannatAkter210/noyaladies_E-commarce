import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import Loader from "../components/ui/Loader";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [banner, setBanner] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, setRes] = await Promise.all([
          api.get("/products"),
          api.get("/settings"),
        ]);
        setProducts(prodRes.data.data || []);
        setBanner(setRes.data.data || null);
      } catch (error) {
        console.error("Error loading home data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const circleCategories = [
    {
      name: "For Ladies",
      param: "Ladies Clothing",
      emoji: "👗",
      bg: "from-rose-900 to-rose-700",
      img: banner?.catSistersImg,
    },
    {
      name: "For Gents",
      param: "Gents Clothing",
      emoji: "👔",
      bg: "from-slate-900 to-slate-700",
      img: banner?.catBrothersImg,
    },
    {
      name: "Cosmetics",
      param: "Ladies Cosmetics",
      emoji: "💄",
      bg: "from-pink-900 to-rose-600",
      img: banner?.catMakeupImg,
    },
    {
      name: "New Arrivals",
      param: "",
      emoji: "✨",
      bg: "from-emerald-900 to-emerald-700",
      img: banner?.catNewImg,
    },
  ];

  return (
    <div className="bg-neutral-50 text-gray-900 transition-colors duration-300">
      {/* 1. Split Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* বাম পাশের বড় ব্যানার */}
          <div className="lg:col-span-2 relative rounded-2xl overflow-hidden bg-gradient-to-br from-rose-950 via-rose-900 to-amber-900 h-[360px] md:h-[460px] shadow-md group">
            {banner?.heroBannerImg && (
              <img
                src={banner.heroBannerImg}
                alt="NoyaLadies Main Banner"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-700"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex flex-col justify-end items-start text-left p-6 md:p-10 text-white">
              {!banner?.heroBannerImg && <div className="text-4xl mb-2">👑</div>}
              <span className="text-[11px] md:text-xs uppercase tracking-[0.2em] text-amber-300 font-bold mb-1.5">
                NOYALADIES EXCLUSIVE
              </span>
              <h1 className="text-xl sm:text-2xl md:text-2xl font-serif font-bold tracking-wide leading-tight max-w-xl">
                {banner?.heroTitle || "WEAR DIFFERENT GLOW DIFFERENT"}
              </h1>
              <p className="text-xs md:text-sm text-rose-100/90 max-w-md mt-2.5">
                {banner?.heroSubtitle ||
                  "Discover curated Ladies & Gents fashion alongside 100% authentic beauty & skincare essentials."}
              </p>
              <Link
                to="/shop"
                className="mt-5 bg-white text-rose-950 hover:bg-amber-400 font-bold px-6 py-2.5 rounded-full text-xs md:text-sm transition shadow"
              >
                Shop Collection
              </Link>
            </div>
          </div>

          {/* ডান পাশের ২টি ছোট কার্ড */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 h-auto lg:h-[460px]">
            {/* উপরের কার্ড */}
            <Link
              to="/shop?category=Ladies Cosmetics"
              className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-amber-900 via-rose-900 to-pink-800 h-44 lg:h-full shadow-md group"
            >
              {banner?.promoTopImg ? (
                <img
                  src={banner.promoTopImg}
                  alt="Cosmetics Promo"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-500"
                />
              ) : (
                <div className="absolute top-4 right-5 text-5xl opacity-90 group-hover:scale-110 transition">
                  💄
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 flex flex-col justify-end items-start text-white">
                <span className="text-[11px] uppercase tracking-wider text-amber-300 font-bold">
                  100% Authentic
                </span>
                <h3 className="text-lg font-serif font-bold">
                  {banner?.promoTopTitle || "Luxury Cosmetics"}
                </h3>
                <span className="mt-2.5 inline-block bg-white text-rose-950 group-hover:bg-amber-400 font-bold px-4 py-1.5 rounded-full text-xs transition shadow">
                  Shop Collection
                </span>
              </div>
            </Link>

            {/* নিচের কার্ড */}
            <Link
              to="/shop?category=Gents Clothing"
              className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-neutral-800 to-stone-800 h-44 lg:h-full shadow-md group"
            >
              {banner?.promoBottomImg ? (
                <img
                  src={banner.promoBottomImg}
                  alt="Fashion Promo"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-500"
                />
              ) : (
                <div className="absolute top-4 right-5 text-5xl opacity-90 group-hover:scale-110 transition">
                  👗
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 flex flex-col justify-end items-start text-white">
                <span className="text-[11px] uppercase tracking-wider text-amber-300 font-bold">
                  New Arrivals
                </span>
                <h3 className="text-lg font-serif font-bold">
                  {banner?.promoBottomTitle || "Ladies & Gents Wear"}
                </h3>
                <span className="mt-2.5 inline-block bg-white text-rose-950 group-hover:bg-amber-400 font-bold px-4 py-1.5 rounded-full text-xs transition shadow">
                  Shop Collection
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category (Circular Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl md:text-2xl font-serif font-bold">Shop by Category</h2>
          <Link to="/shop" className="text-xs font-bold text-rose-900 hover:underline">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center max-w-4xl mx-auto">
          {circleCategories.map((cat) => (
            <Link
              key={cat.name}
              to={cat.param ? `/shop?category=${encodeURIComponent(cat.param)}` : "/shop"}
              className="group flex flex-col items-center space-y-2.5"
            >
              <div
                className={`w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br ${cat.bg} border-4 border-white group-hover:border-amber-400 shadow-md overflow-hidden flex items-center justify-center text-4xl group-hover:scale-105 transition duration-300`}
              >
                {cat.img ? (
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover" />
                ) : (
                  cat.emoji
                )}
              </div>
              <span className="text-xs md:text-sm font-semibold text-gray-800 group-hover:text-rose-900">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Week Bestsellers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-serif font-bold">Week Bestsellers</h2>
            <p className="text-xs text-gray-500">Most loved picks across Bangladesh</p>
          </div>
          <Link to="/shop" className="text-xs font-bold text-rose-900 hover:underline">
            See All →
          </Link>
        </div>

        {loading ? (
          <Loader />
        ) : products.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl text-center border border-gray-100 text-sm text-gray-500">
            No products uploaded yet. Go to <b>Admin Panel → Manage Products</b> to upload from your gallery!
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.slice(0, 4).map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        )}
      </section>

      {/* 4. Just Landed Section */}
      {products.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl md:text-2xl font-serif font-bold">Just Landed</h2>
              <p className="text-xs text-gray-500">Fresh arrivals added this week</p>
            </div>
            <Link to="/shop" className="text-xs font-bold text-rose-900 hover:underline">
              See All →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...products].reverse().slice(0, 4).map((item) => (
              <ProductCard key={`new-${item._id}`} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* 5. Brand Guide / Editorial Section */}
      <section className="bg-white border-t border-pink-100 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-gray-700">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">
            Fashion & Beauty in Bangladesh — Chosen for Comfort
          </h2>
          <p className="text-sm leading-relaxed text-gray-600">
            At <b>NoyaLadies</b>, we bring together breathable fabrics for Ladies and Gents alongside skin-safe, authentic cosmetics essentials. Order online from anywhere in Bangladesh and pay conveniently with Cash on Delivery.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="p-5 rounded-2xl bg-pink-50/70 border border-pink-100">
              <h3 className="font-bold text-gray-900 text-sm mb-1">✨ 100% Authentic</h3>
              <p className="text-xs text-gray-500">
                Original cosmetics and quality-checked fabrics.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-pink-50/70 border border-pink-100">
              <h3 className="font-bold text-gray-900 text-sm mb-1">🚚 Fast Delivery</h3>
              <p className="text-xs text-gray-500">
                Next-day delivery inside Dhaka and quick nationwide shipping.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-pink-50/70 border border-pink-100">
              <h3 className="font-bold text-gray-900 text-sm mb-1">💵 Cash on Delivery</h3>
              <p className="text-xs text-gray-500">
                Inspect your parcel at your doorstep before paying.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
