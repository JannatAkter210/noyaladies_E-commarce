import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import { ProtectedRoute, AdminRoute } from "./guards";
import { useAuth } from "../features/auth/useAuth";

// Public Pages
import Home from "../pages/Home";
import Shop from "../features/products/pages/Shop";
import ProductDetails from "../features/products/pages/ProductDetails";
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";

// Protected User Pages
import Cart from "../features/cart/pages/Cart";
import Checkout from "../features/cart/pages/Checkout";
import MyWishlist from "../features/user-profile/pages/MyWishlist";
import MyOrders from "../features/user-profile/pages/MyOrders";

// Dashboard Pages
import DashboardHome from "../features/dashboard/pages/DashboardHome";
import AddProduct from "../features/dashboard/pages/AddProduct";
import ManageProducts from "../features/dashboard/pages/ManageProducts";
import ManageOrders from "../features/dashboard/pages/ManageOrders";
import ManageUsers from "../features/users/pages/ManageUsers";
import CustomizeHome from "../features/dashboard/pages/CustomizeHome";
import ManageSizes from "../features/dashboard/pages/ManageSizes";
import ManageColors from "../features/dashboard/pages/ManageColors";

// নির্দিষ্ট রোলের জন্য গার্ড
const RoleGuard = ({ allowedRoles, children }) => {
  const { user } = useAuth();
  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "shop", element: <Shop /> },
      { path: "product/:id", element: <ProductDetails /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      {
        path: "cart",
        element: (
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        ),
      },
      {
        path: "checkout",
        element: (
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        ),
      },
      {
        path: "wishlist",
        element: (
          <ProtectedRoute>
            <MyWishlist />
          </ProtectedRoute>
        ),
      },
      {
        path: "my-orders",
        element: (
          <ProtectedRoute>
            <MyOrders />
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <AdminRoute>
        <DashboardLayout />
      </AdminRoute>
    ),
    children: [
      { index: true, element: <DashboardHome /> },
      {
        path: "add-product",
        element: (
          <RoleGuard allowedRoles={["admin", "editor"]}>
            <AddProduct />
          </RoleGuard>
        ),
      },
      {
  path: "manage-colors",
  element: (
    <RoleGuard allowedRoles={["admin", "editor"]}>
      <ManageColors />
    </RoleGuard>
  ),
},

      {
        path: "manage-products",
        element: (
          <RoleGuard allowedRoles={["admin", "editor"]}>
            <ManageProducts />
          </RoleGuard>
        ),
      },
      {
        path: "customize-home",
        element: (
          <RoleGuard allowedRoles={["admin", "editor"]}>
            <CustomizeHome />
          </RoleGuard>
        ),
      },
      {
        path: "manage-orders",
        element: (
          <RoleGuard allowedRoles={["admin", "salesman"]}>
            <ManageOrders />
          </RoleGuard>
        ),
      },
      {
  path: "manage-sizes",
  element: (
    <RoleGuard allowedRoles={["admin", "editor"]}>
      <ManageSizes />
    </RoleGuard>
  ),
},

      {
        path: "manage-users",
        element: (
          <RoleGuard allowedRoles={["admin"]}>
            <ManageUsers />
          </RoleGuard>
        ),
      },
    ],
  },
]);
