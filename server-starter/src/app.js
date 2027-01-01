import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { apiLimiter } from "./middlewares/rateLimit.middleware.js";
import { notFound, errorHandler } from "./middlewares/error.middleware.js";
import authRoutes from "./modules/auth/auth.routes.js";
import userRoutes from "./modules/users/user.routes.js";
import productRoutes from "./modules/products/product.routes.js";
import orderRoutes from "./modules/orders/order.routes.js";
import wishlistRoutes from "./modules/wishlist/wishlist.routes.js";
import settingRoutes from "./modules/settings/setting.routes.js";
import sizeRoutes from "./modules/sizes/size.routes.js";
import colorRoutes from "./modules/colors/color.routes.js";

const app = express();

app.set("trust proxy", 1);

app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

// সরাসরি সব অনুমোদিত ডোমেইন দিয়ে CORS সেটআপ (কোনো Error থ্রো করবে না)
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://noyaladies-e-commarce.vercel.app",
      process.env.CLIENT_URL,
    ].filter(Boolean),
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.use("/api", apiLimiter);

app.get("/", (req, res) => res.json({ success: true, message: "NoyaLadies Server is running" }));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/settings", settingRoutes);
app.use("/api/sizes", sizeRoutes);
app.use("/api/colors", colorRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
