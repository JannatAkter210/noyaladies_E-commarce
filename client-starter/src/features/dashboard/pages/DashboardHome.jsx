import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../api/axios";
import Loader from "../../../components/ui/Loader";

const DashboardHome = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/orders/stats");
        setStats(res.data.data);
      } catch (err) {
        console.error("Failed to load stats:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Loader />;

  const cards = [
    {
      title: "This Month Sold Items",
      value: stats?.monthlySoldItems || 0,
      subtitle: "Products sold this month",
      color: "bg-emerald-50 border-emerald-200 text-emerald-900 hover:border-emerald-400",
      icon: "🛍️",
      link: "/dashboard/manage-orders",
    },
    {
      title: "Monthly Revenue",
      value: `৳${stats?.monthlyRevenue || 0}`,
      subtitle: "Excluding cancelled orders",
      color: "bg-amber-50 border-amber-200 text-amber-900 hover:border-amber-400",
      icon: "💰",
      link: "/dashboard/manage-orders",
    },
    {
      title: "Total Orders",
      value: stats?.totalOrders || 0,
      subtitle: "All-time customer orders",
      color: "bg-blue-50 border-blue-200 text-blue-900 hover:border-blue-400",
      icon: "📦",
      link: "/dashboard/manage-orders",
    },
    {
      title: "Cancelled Orders",
      value: stats?.cancelledOrders || 0,
      subtitle: "Orders cancelled by users/admin",
      color: "bg-rose-50 border-rose-200 text-rose-900 hover:border-rose-400",
      icon: "❌",
      link: "/dashboard/manage-orders",
    },
    {
      title: "Pending Orders",
      value: stats?.pendingOrders || 0,
      subtitle: "Waiting for confirmation",
      color: "bg-orange-50 border-orange-200 text-orange-900 hover:border-orange-400",
      icon: "⏳",
      link: "/dashboard/manage-orders",
    },
    {
      title: "Delivered Orders",
      value: stats?.deliveredOrders || 0,
      subtitle: "Successfully completed",
      color: "bg-teal-50 border-teal-200 text-teal-900 hover:border-teal-400",
      icon: "✅",
      link: "/dashboard/manage-orders",
    },
    {
      title: "Total Products",
      value: stats?.totalProducts || 0,
      subtitle: "Clothing & Cosmetics items",
      color: "bg-purple-50 border-purple-200 text-purple-900 hover:border-purple-400",
      icon: "👗",
      link: "/dashboard/manage-products",
    },
    {
      title: "Registered Customers",
      value: stats?.totalUsers || 0,
      subtitle: "Active user accounts",
      color: "bg-indigo-50 border-indigo-200 text-indigo-900 hover:border-indigo-400",
      icon: "👥",
      link: "/dashboard/manage-users",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-gray-900">
            Store Analytics & Overview
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Monitor monthly sales, orders, cancellations, and inventory performance.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/dashboard/add-product"
            className="bg-rose-900 hover:bg-rose-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition"
          >
            + Add Product
          </Link>
          <Link
            to="/dashboard/manage-orders"
            className="bg-amber-500 hover:bg-amber-600 text-neutral-950 text-xs font-semibold px-4 py-2.5 rounded-lg transition"
          >
            Manage Orders
          </Link>
        </div>
      </div>

      {/* 8 Interactive Clickable Analytics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => (
          <Link
            key={card.title}
            to={card.link}
            className={`group p-5 rounded-2xl border ${card.color} shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between`}
          >
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold uppercase tracking-wider opacity-80">
                {card.title}
              </span>
              <span className="text-xl group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-bold">{card.value}</h3>
              <div className="flex items-center justify-between mt-1">
                <p className="text-xs opacity-75">{card.subtitle}</p>
                <span className="text-xs font-bold opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                  →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default DashboardHome;
