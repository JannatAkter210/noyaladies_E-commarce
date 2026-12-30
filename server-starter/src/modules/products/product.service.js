import { Product } from "./product.model.js";
import ApiError from "../../utils/ApiError.js";

export const createProduct = async (payload) => {
  return await Product.create(payload);
};

export const getAllProducts = async (query) => {
  const { mainCategory, subCategory, search, featured } = query;
  const filter = {};

  if (mainCategory) filter.mainCategory = mainCategory;
  if (subCategory) filter.subCategory = subCategory;
  if (featured === "true") filter.isFeatured = true;
  if (search) {
    filter.name = { $regex: search, $options: "i" };
  }

  return await Product.find(filter).sort({ createdAt: -1 });
};

export const getProductById = async (id) => {
  const product = await Product.findById(id);
  if (!product) {
    throw new ApiError(404, "Product not found");
  }
  return product;
};

export const updateProduct = async (id, payload) => {
  const product = await Product.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    throw new ApiError(404, "Product not found");
  }
  return product;
};

export const deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    throw new ApiError(404, "Product not found");
  }
  return product;
};
