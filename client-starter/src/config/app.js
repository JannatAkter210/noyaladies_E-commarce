// Notun project e age ei file ta bodlan: nam ar sidebar menu
import { LayoutDashboard, ShieldCheck, Users } from "lucide-react";

export const APP_NAME = "My Project";

export const MENU = {
  user: [{ to: "/dashboard", label: "Dashboard", icon: LayoutDashboard }],
  admin: [
    { to: "/admin", label: "Overview", icon: ShieldCheck },
    { to: "/admin/users", label: "Users", icon: Users },
  ],
};

// Login er por ke kothay jabe
export const homeFor = (user) => (user?.role === "admin" ? "/admin" : "/dashboard");
