import mongoose from "mongoose";

const settingSchema = new mongoose.Schema(
  {
    // Top Countdown Offer Bar
    offerActive: { type: Boolean, default: true },
    offerText: { type: String, default: "CLOCK'S TICKING... THE OFFER ENDS IN !" },
    offerEndDate: {
      type: Date,
      default: () => new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // ডিফল্ট ২ দিন পর শেষ হবে
    },

    // Hero & Promo Banners
    heroTitle: { type: String, default: "WEAR DIFFERENT GLOW DIFFERENT" },
    heroSubtitle: {
      type: String,
      default: "Discover curated Ladies & Gents fashion alongside 100% authentic beauty & jewellery essentials.",
    },
    heroBannerImg: { type: String, default: "" },
    promoTopTitle: { type: String, default: "Luxury Cosmetics" },
    promoTopImg: { type: String, default: "" },
    promoBottomTitle: { type: String, default: "Ladies & Gents Wear" },
    promoBottomImg: { type: String, default: "" },

    // ৬টি গোল ক্যাটাগরির ছবি
    catSistersImg: { type: String, default: "" },
    catBrothersImg: { type: String, default: "" },
    catMakeupImg: { type: String, default: "" },
    catJewelleryImg: { type: String, default: "" },
    catNewImg: { type: String, default: "" },
    catGiftsImg: { type: String, default: "" },
    whatsappNumber: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Setting = mongoose.model("Setting", settingSchema);
