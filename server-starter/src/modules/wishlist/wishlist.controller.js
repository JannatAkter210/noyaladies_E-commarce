import { Wishlist } from "./wishlist.model.js";
import "../products/product.model.js";

export const getMyWishlist = async (req, res, next) => {
  try {
    const userId = req.user?._id || req.user?.id || req.user?.userId;
    if (!userId) {
      return res.status(200).json({ success: true, data: [] });
    }

    let wishlist = await Wishlist.findOne({ user: userId }).populate("products");
    if (!wishlist) {
      wishlist = await Wishlist.create({ user: userId, products: [] });
    }
    const validProducts = (wishlist.products || []).filter((item) => item !== null);
    res.status(200).json({ success: true, data: validProducts });
  } catch (error) {
    next(error);
  }
};

export const toggleWishlist = async (req, res, next) => {
  try {
    const userId = req.user?._id || req.user?.id || req.user?.userId;
    const { productId } = req.body;
    let wishlist = await Wishlist.findOne({ user: userId });

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: userId, products: [productId] });
    } else {
      const index = wishlist.products.findIndex((id) => id.toString() === productId);
      if (index > -1) {
        wishlist.products.splice(index, 1);
      } else {
        wishlist.products.push(productId);
      }
      await wishlist.save();
    }

    const updated = await Wishlist.findById(wishlist._id).populate("products");
    const validProducts = (updated.products || []).filter((item) => item !== null);
    res.status(200).json({
      success: true,
      message: "Wishlist updated",
      data: validProducts,
    });
  } catch (error) {
    next(error);
  }
};
