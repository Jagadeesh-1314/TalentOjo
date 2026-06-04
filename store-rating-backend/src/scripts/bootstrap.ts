import prisma from "../config/prisma";
import { seedData } from "./seed";

export const bootstrap = async () => {
  try {
    console.log("🚀 Bootstrapping application...");

    // 1. Check DB connection
    await prisma.$connect();
    console.log("✅ Database connected");

    // 2. Run seed
    await seedData();

    console.log("🎉 Bootstrapping completed");
  } catch (error) {
    console.error("❌ Bootstrap failed:", error);
    process.exit(1);
  }
};