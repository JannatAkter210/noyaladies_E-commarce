import { Order } from "./order.model.js";
import { Product } from "../products/product.model.js";
import User from "../users/user.model.js";
import ApiError from "../../utils/ApiError.js";

export const createOrder = async (userId, payload) => {
  return await Order.create({ ...payload, user: userId });
};

export const getAllOrders = async () => {
  return await Order.find().populate("user", "name email").sort({ createdAt: -1 });
};

export const getUserOrders = async (userId) => {
  return await Order.find({ user: userId }).sort({ createdAt: -1 });
};

export const updateOrderStatus = async (id, status) => {
  const order = await Order.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
  if (!order) throw new ApiError(404, "Order not found");
  return order;
};

export const getDashboardStats = async () => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [
    totalOrders,
    pendingOrders,
    deliveredOrders,
    cancelledOrders,
    totalProducts,
    totalUsers,
    monthlyOrders,
  ] = await Promise.all([
    Order.countDocuments(),
    Order.countDocuments({ status: "Pending" }),
    Order.countDocuments({ status: "Delivered" }),
    Order.countDocuments({ status: "Cancelled" }),
    Product.countDocuments(),
    User.countDocuments({ role: "user" }),
    Order.find({
      createdAt: { $gte: startOfMonth },
      status: { $ne: "Cancelled" },
    }),
  ]);

  let monthlySoldItems = 0;
  let monthlyRevenue = 0;

  monthlyOrders.forEach((order) => {
    monthlyRevenue += order.totalAmount;
    order.items.forEach((item) => {
      monthlySoldItems += item.quantity;
    });
  });

  return {
    totalOrders,
    pendingOrders,
    deliveredOrders,
    cancelledOrders,
    totalProducts,
    totalUsers,
    monthlySoldItems,
    monthlyRevenue,
  };
};
