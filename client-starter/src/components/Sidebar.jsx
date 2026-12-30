import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../features/auth/useAuth";

const Sidebar = () => {
  const { user } = useAuth();
  const role = user?.role || "user";

  const allMenuItems = [
    { name: "Dashboard Overview", path: "/dashboard", icon: "📊", end: true, roles: ["admin", "salesman", "editor"] },
    { name: "Add New Product", path: "/dashboard/add-product", icon: "➕", roles: ["admin", "editor"] },
    { name: "Manage Products", path: "/dashboard/manage-products", icon: "👗", roles: ["admin", "editor"] },
    { name: "Customize Home", path: "/dashboard/customize-home", icon: "🎨", roles: ["admin", "editor"] },
    { name: "Manage Orders", path: "/dashboard/manage-orders", icon: "📦", roles: ["admin", "salesman"] },
    { name: "Manage Users", path: "/dashboard/manage-users", icon: "👥", roles: ["admin"] },
    { name: "Manage Sizes", path: "/dashboard/manage-sizes", icon: "📏", roles: ["admin", "editor"] },
    { name: "Manage Colors", path: "/dashboard/manage-colors", icon: "🎨", roles: ["admin", "editor"] },
  ];

  const menuItems = allMenuItems.filter((item) => item.roles.includes(role));

  return (
    <aside className="w-64 bg-rose-950 text-rose-50 min-h-screen flex flex-col justify-between p-5">
      <div>
        <div className="mb-8 border-b border-rose-800/60 pb-4">
          <Link to="/" className="text-xl font-serif font-bold tracking-wider text-white">
            NOYA<span className="text-amber-400">LADIES</span>
          </Link>
          <p className="text-[11px] text-rose-300 mt-1 uppercase tracking-wider">
            {role} Panel
          </p>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? "bg-amber-500 text-neutral-950 font-semibold shadow-sm"
                    : "text-rose-100 hover:bg-rose-900/70"
                }`
              }
            >
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="border-t border-rose-800/60 pt-4">
        <Link
          to="/"
          className="flex items-center justify-center gap-2 w-full py-2.5 bg-rose-900 hover:bg-rose-800 text-white text-xs font-semibold rounded-lg transition"
        >
          ← Back to Website
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
