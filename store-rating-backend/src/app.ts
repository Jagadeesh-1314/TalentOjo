import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";

import adminRoutes from "./routes/admin.routes";
import storeRoutes from "./routes/store.routes";
import ratingRoutes from "./routes/rating.routes";
import ownerRoutes from "./routes/owner.routes";
import { errorHandler } from "./middleware/error.middleware";
import cookieParser from "cookie-parser";
import userRatingRoutes from "./routes/userRating.routes";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

app.use(errorHandler);

app.use(cookieParser());

app.use("/api/auth", authRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/stores", storeRoutes);

app.use("/api/ratings", ratingRoutes);

app.use("/api/owner", ownerRoutes);

app.use("/api/user-rating", userRatingRoutes);

export default app;