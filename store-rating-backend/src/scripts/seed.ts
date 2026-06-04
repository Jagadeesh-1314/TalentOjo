import prisma from "../config/prisma";
import bcrypt from "bcrypt";

export const seedData = async () => {
  console.log("🌱 Seeding data...");

  // ---------- ADMIN ----------
  const adminExists = await prisma.user.findUnique({
    where: { email: "admin@gmail.com" },
  });

  if (!adminExists) {
    const adminPass = await bcrypt.hash("Admin@123", 10);

    await prisma.user.create({
      data: {
        name: "System Administrator Default",
        email: "admin@gmail.com",
        password: adminPass,
        address: "System HQ",
        role: "ADMIN",
      },
    });

    console.log("👑 Admin created");
  }

  // ---------- OWNERS ----------
  const owner1 = await prisma.user.upsert({
    where: { email: "owner1@gmail.com" },
    update: {},
    create: {
      name: "Store Owner One Person",
      email: "owner1@gmail.com",
      password: await bcrypt.hash("Owner@123", 10),
      address: "Hyderabad",
      role: "OWNER",
    },
  });

  const owner2 = await prisma.user.upsert({
    where: { email: "owner2@gmail.com" },
    update: {},
    create: {
      name: "Store Owner Two Person",
      email: "owner2@gmail.com",
      password: await bcrypt.hash("Owner@123", 10),
      address: "Chennai",
      role: "OWNER",
    },
  });

  // ---------- USERS ----------
  const user1 = await prisma.user.upsert({
    where: { email: "user1@gmail.com" },
    update: {},
    create: {
      name: "Normal User One Person",
      email: "user1@gmail.com",
      password: await bcrypt.hash("User@123", 10),
      address: "Vijayawada",
      role: "USER",
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: "user2@gmail.com" },
    update: {},
    create: {
      name: "Normal User Two Person",
      email: "user2@gmail.com",
      password: await bcrypt.hash("User@123", 10),
      address: "Guntur",
      role: "USER",
    },
  });

  // ---------- STORES ----------
  const store1 = await prisma.store.upsert({
    where: { email: "techmart@gmail.com" },
    update: {},
    create: {
      name: "Tech Mart",
      email: "techmart@gmail.com",
      address: "Hyderabad",
      ownerId: owner1.id,
    },
  });

  const store2 = await prisma.store.upsert({
    where: { email: "freshmart@gmail.com" },
    update: {},
    create: {
      name: "Fresh Mart",
      email: "freshmart@gmail.com",
      address: "Chennai",
      ownerId: owner2.id,
    },
  });

  // ---------- RATINGS ----------
  await prisma.rating.upsert({
    where: {
      userId_storeId: {
        userId: user1.id,
        storeId: store1.id,
      },
    },
    update: {},
    create: {
      userId: user1.id,
      storeId: store1.id,
      rating: 5,
    },
  });

  await prisma.rating.upsert({
    where: {
      userId_storeId: {
        userId: user2.id,
        storeId: store1.id,
      },
    },
    update: {},
    create: {
      userId: user2.id,
      storeId: store1.id,
      rating: 4,
    },
  });

  console.log("🌟 Seeding completed");
};