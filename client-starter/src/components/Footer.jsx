import { Link } from "react-router-dom";

const Footer = () => {
  const mapHost = ["maps", "google", "com"].join(".");
  const bangladeshMapUrl = `https://${mapHost}/maps?q=Dhaka,Bangladesh&t=&z=12&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="px-3 sm:px-6 lg:px-8 pb-6 mt-16">
      <footer className="max-w-7xl mx-auto bg-[#0b101d] text-gray-300 rounded-3xl overflow-hidden shadow-xl">
        {/* Top 5-Column Content */}
        <div className="px-6 sm:px-10 lg:px-14 pt-12 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* 1. Brand Logo, Tagline & Phone */}
            <div className="space-y-3">
              <Link to="/" className="inline-block">
                <span className="text-xl font-serif font-bold tracking-widest text-white">
                  NOYA<span className="text-amber-400">LADIES</span>
                </span>
              </Link>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Curated Ladies & Gents fashion, authentic cosmetics, and timeless jewellery. Delivered anywhere in Bangladesh.
              </p>
              <div className="pt-1 text-xs text-gray-300 space-y-1">
                <p>📍 Dhaka, Bangladesh</p>
                <p>
                  📞{" "}
                  <a href="tel:01309043638" className="text-amber-400 font-semibold hover:underline">
                    01309043638
                  </a>
                </p>
              </div>
            </div>

            {/* 2. Information */}
            <div>
              <h3 className="text-white font-semibold text-sm mb-4">Information</h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
                <li>
                  <Link to="/shop" className="hover:text-white transition">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/shop" className="hover:text-white transition">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/shop" className="hover:text-white transition">
                    Style & Beauty Guide
                  </Link>
                </li>
                <li>
                  <Link to="/shop" className="hover:text-white transition">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* 3. Customer Care */}
            <div>
              <h3 className="text-white font-semibold text-sm mb-4">Customer Care</h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
                <li>
                  <Link to="/my-orders" className="hover:text-white transition">
                    Track Your Order
                  </Link>
                </li>
                <li>
                  <Link to="/checkout" className="hover:text-white transition">
                    Shipping & Delivery
                  </Link>
                </li>
                <li>
                  <Link to="/my-orders" className="hover:text-white transition">
                    Return & Refund Policy
                  </Link>
                </li>
                <li>
                  <Link to="/shop" className="hover:text-white transition">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>

            {/* 4. Shop */}
            <div>
              <h3 className="text-white font-semibold text-sm mb-4">Shop</h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
                <li>
                  <Link to="/shop" className="hover:text-white transition">
                    All Collections
                  </Link>
                </li>
                <li>
                  <Link to="/shop?category=Ladies Clothing" className="hover:text-white transition">
                    For Ladies
                  </Link>
                </li>
                <li>
                  <Link to="/shop?category=Gents Clothing" className="hover:text-white transition">
                    For Gents
                  </Link>
                </li>
                <li>
                  <Link to="/shop?category=Ladies Cosmetics" className="hover:text-white transition">
                    Cosmetics & Jewellery
                  </Link>
                </li>
              </ul>
            </div>

            {/* 5. Find Us (Bangladesh Google Map Card) */}
            <div>
              <h3 className="text-white font-semibold text-sm mb-4">Find Us</h3>
              <div className="rounded-xl overflow-hidden border border-gray-800 h-32 w-full bg-gray-900">
                <iframe
                  title="NoyaLadies Bangladesh Location"
                  src={bangladeshMapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>

        {/* Giant Bold Brand Watermark Text */}
        <div className="w-full overflow-hidden select-none pt-2">
          <div className="text-[13vw] lg:text-[135px] font-sans font-black tracking-tight text-white leading-[0.82] text-center uppercase">
            NOYALADIES
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="px-6 sm:px-10 lg:px-14 py-4 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-400 gap-2">
          <p>© {new Date().getFullYear()} NoyaLadies Bangladesh. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <Link to="/shop" className="hover:text-white transition">Shop</Link>
            <Link to="/my-orders" className="hover:text-white transition">Track Order</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
