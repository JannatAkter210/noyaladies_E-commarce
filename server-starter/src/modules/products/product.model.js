import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },
    discountPrice: {
      type: Number,
      default: 0,
    },
    mainCategory: {
      type: String,
      required: true,
      enum: ["Ladies Clothing", "Gents Clothing", "Ladies Cosmetics"],
    },
    subCategory: {
      type: String,
      required: true,
      trim: true,
    },
    images: {
      type: [String],
      required: [true, "At least one image URL is required"],
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    sizes: {
      type: [String],
      default: [],
    },
    colors: {
      type: [String],
      default: [],
    },
    weightOrVolume: {
      type: String,
      default: "",
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);
